import {
  create as createAxios,
  isAxiosError,
  type AxiosError,
  type InternalAxiosRequestConfig,
} from 'axios';

import { notifyApiError } from '@/lib/api-error-events';
import { apiErrorDisplayMessage } from '@/lib/api-errors';
import { notifySessionExpired } from '@/lib/auth-events';
import { getBiometricEnabled } from '@/lib/biometric';
import { reportConnectionOk, reportConnectionProblem } from '@/lib/connection-events';
import { env } from '@/lib/env';
import { getActiveLanguage } from '@/lib/i18n';
import { isAccessTokenExpiring } from '@/lib/jwt';
import { isReadRequest, isTransientRequestError } from '@/lib/request-errors';
import {
  clearSession,
  ensureSessionHydrated,
  getAccessToken,
  getRefreshToken,
  getSessionUser,
  peekStoredSession,
  saveSession,
} from '@/lib/session';
import { getAuthRepository } from '@/services/auth/auth.repository';

type RetriableConfig = InternalAxiosRequestConfig & { _retry?: boolean };

/**
 * A API recusou o refresh token (400/401/403) ou não há token guardado: a sessão acabou de
 * verdade. Qualquer outra falha do refresh (sem rede, tempo esgotado, 5xx) é passageira e
 * NUNCA apaga a sessão — antes, uma queda de rede no refresh mandava a pessoa para o login.
 */
class RefreshRejectedError extends Error {
  constructor() {
    super('Sessão encerrada pela API.');
    this.name = 'RefreshRejectedError';
  }
}

/**
 * Instância única do axios usada pelos repositórios *.axios.repository.ts.
 * A baseURL vem da env EXPO_PUBLIC_API_URL.
 */
export const api = createAxios({
  baseURL: env.apiUrl,
  // A API dorme após 10 min sem uso e leva alguns segundos para acordar: com 15 s as primeiras
  // chamadas caíam em "Não foi possível conectar".
  timeout: 25000,
  headers: {
    'Content-Type': 'application/json',
  },
});

/** Uma promise compartilhada evita vários refreshes em paralelo. */
let refreshPromise: Promise<string> | null = null;

api.interceptors.request.use(async (config) => {
  const url = config.url ?? '';
  let token = getAccessToken();

  // Endpoints [AllowAnonymous] devolvem 200 sem usuário se o JWT estiver expirado,
  // e a listagem esconde Pendente. Renova (ou omite) o Bearer antes de enviar.
  if (token && !isAuthPublicPath(url) && isAccessTokenExpiring(token) && getRefreshToken()) {
    const current = token;
    try {
      token = await refreshAccessTokenShared();
    } catch (refreshError) {
      if (refreshError instanceof RefreshRejectedError) {
        await endSession();
        token = null;
      } else {
        // Rede instável: segue com o token atual enquanto ele ainda vale.
        token = isAccessTokenExpiring(current, 0) ? null : current;
      }
    }
  } else if (token && isAccessTokenExpiring(token, 0)) {
    token = null;
  }

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  } else if (config.headers) {
    delete config.headers.Authorization;
  }
  if (env.appKey) {
    config.headers['X-App-Key'] = env.appKey;
  }
  // Idioma escolhido no app, para a API poder responder no mesmo idioma (se ela usar este header).
  config.headers['Accept-Language'] = getActiveLanguage();
  return config;
});

api.interceptors.response.use(
  (response) => {
    reportConnectionOk();
    return response;
  },
  async (error: AxiosError) => {
    const original = error.config as RetriableConfig | undefined;
    const status = error.response?.status;
    const url = original?.url ?? '';
    const hadBearer = Boolean(original?.headers?.Authorization);
    const shouldRetry401 =
      Boolean(original) &&
      hadBearer &&
      status === 401 &&
      !original?._retry &&
      !isAuthPublicPath(url);

    if (shouldRetry401 && original) {
      original._retry = true;

      try {
        const accessToken = await refreshAccessTokenShared();
        original.headers.Authorization = `Bearer ${accessToken}`;
        return api(original);
      } catch (refreshError) {
        if (refreshError instanceof RefreshRejectedError) {
          await endSession();
        } else if (isReadRequest(original.method)) {
          if (isTransientRequestError(refreshError)) reportConnectionProblem();
        } else if (!isQuietErrorPath(url)) {
          // Ação da pessoa (enviar, salvar): mostra que a rede falhou, sem derrubar a sessão.
          notifyApiError(apiErrorDisplayMessage(refreshError));
        }
        return Promise.reject(error);
      }
    }

    if (isReadRequest(original?.method)) {
      // Leituras: a tela mostra o próprio estado e o React Query tenta de novo. Falha de rede
      // vira só a faixa "Sem conexão"; nada de modal por cima do Início.
      if (isTransientRequestError(error)) reportConnectionProblem();
    } else if (!isQuietErrorPath(url)) {
      notifyApiError(apiErrorDisplayMessage(error));
    }
    return Promise.reject(error);
  },
);

/** Apaga a sessão e manda para o login — só quando a API recusou o refresh token. */
async function endSession() {
  const locked = !getAccessToken() && (await getBiometricEnabled()) && (await peekStoredSession());
  if (locked) return;
  await clearSession();
  notifySessionExpired();
}

/**
 * Falhas que a própria tela trata, sem o modal global de erro. O alerta de emergência mostra o
 * resultado na tela dele ("não foi possível confirmar — ligue 190"): um modal por cima atrapalharia.
 */
function isQuietErrorPath(url: string) {
  return (
    url.includes('/Auth/refresh') ||
    url.includes('/Auth/logout') ||
    url.includes('/EmergencyAlert')
  );
}

function isAuthPublicPath(url: string) {
  return (
    url.includes('/Auth/login') ||
    url.includes('/Auth/register') ||
    url.includes('/Auth/refresh') ||
    url.includes('/Auth/logout')
  );
}

async function refreshAccessTokenShared(): Promise<string> {
  if (!refreshPromise) {
    refreshPromise = (async () => {
      // Pós-F5 a memória pode estar vazia: relê o storage antes de desistir.
      await ensureSessionHydrated();

      const refreshToken = getRefreshToken();
      if (!refreshToken) {
        throw new RefreshRejectedError();
      }

      const result = await getAuthRepository()
        .refresh(refreshToken)
        .catch((error: unknown) => {
          const status = isAxiosError(error) ? error.response?.status : undefined;
          if (status === 400 || status === 401 || status === 403) {
            throw new RefreshRejectedError();
          }
          throw error;
        });
      const user = result.user ?? getSessionUser();
      if (!user) {
        throw new Error('Usuário da sessão ausente.');
      }

      if (!result.accessToken || !result.refreshToken) {
        throw new Error('Resposta de refresh incompleta.');
      }

      await saveSession({
        accessToken: result.accessToken,
        refreshToken: result.refreshToken,
        user,
      });

      return result.accessToken;
    })().finally(() => {
      refreshPromise = null;
    });
  }

  return refreshPromise;
}
