import { create as createAxios } from 'axios';

import { env } from '@/lib/env';
import { onlyDigits } from '@/lib/masks';
import { getAccessToken } from '@/lib/session';
import type { AuthRepository } from '@/services/auth/auth.repository';
import type {
  AuthResult,
  GoogleRegisterPayload,
  GoogleStartResult,
  LoginPayload,
  SignupPayload,
} from '@/services/auth/auth.types';

interface ApiAuthResponse {
  accessToken?: string;
  refreshToken?: string;
  /** Campo legado — algumas versões da API ainda enviam `token`. */
  token?: string;
  user: {
    id: string;
    name: string;
    email: string;
  };
}

interface ApiGoogleStartResponse {
  status?: string;
  session?: ApiAuthResponse | null;
  profile?: {
    email?: string;
    name?: string;
  } | null;
}

/**
 * Cliente sem interceptor de refresh — usado só para login/register/refresh/logout
 * e evita dependência circular com @/lib/axios.
 */
const authApi = createAxios({
  baseURL: env.apiUrl,
  timeout: 15000,
  headers: {
    'Content-Type': 'application/json',
  },
});

/** Implementação real: fala com a EncontrameApi via axios. */
export const authAxiosRepository: AuthRepository = {
  async login(payload: LoginPayload) {
    const { data } = await authApi.post<ApiAuthResponse>('/Auth/login', {
      identifier: payload.identifier,
      password: payload.password,
    });
    return mapAuthResult(data);
  },

  async signup(payload: SignupPayload) {
    const { data } = await authApi.post<ApiAuthResponse>('/Auth/register', {
      name: payload.name,
      document: onlyDigits(payload.cpf),
      email: payload.email,
      cellPhone: onlyDigits(payload.phone),
      cep: onlyDigits(payload.cep),
      password: payload.password,
      termsAcceptedAt: payload.termsAcceptedAt ?? null,
    });
    return mapAuthResult(data);
  },

  async refresh(refreshToken: string) {
    // Prazo maior que o das outras chamadas: se a resposta do refresh se perde, o aparelho fica
    // com o token antigo (a API troca o token a cada refresh).
    const { data } = await authApi.post<ApiAuthResponse>(
      '/Auth/refresh',
      { refreshToken },
      { timeout: 30000 },
    );
    return mapAuthResult(data);
  },

  async logout(refreshToken: string | null) {
    try {
      await authApi.post('/Auth/logout', { refreshToken: refreshToken ?? undefined });
    } catch {
      // Best-effort: limpar sessão local mesmo se a API falhar.
    }
  },

  async deleteAccount() {
    const token = getAccessToken();
    await authApi.delete('/Auth/me', {
      headers: token ? { Authorization: `Bearer ${token}` } : {},
    });
  },

  async googleStart(idToken: string) {
    const { data } = await authApi.post<ApiGoogleStartResponse>('/Auth/google', { idToken });
    return mapGoogleStart(data);
  },

  async googleRegister(payload: GoogleRegisterPayload) {
    const { data } = await authApi.post<ApiAuthResponse>('/Auth/google/register', {
      idToken: payload.idToken,
      name: payload.name,
      document: onlyDigits(payload.cpf),
      cellPhone: onlyDigits(payload.phone),
      cep: onlyDigits(payload.cep),
      termsAcceptedAt: payload.termsAcceptedAt ?? null,
    });
    return mapAuthResult(data);
  },
};

function mapAuthResult(data: ApiAuthResponse): AuthResult {
  const accessToken = data.accessToken || data.token || '';
  const refreshToken = data.refreshToken || '';

  if (!accessToken) {
    throw new Error('Resposta de autenticação sem accessToken.');
  }

  return {
    accessToken,
    refreshToken,
    user: {
      id: String(data.user.id),
      name: data.user.name,
      email: data.user.email,
    },
  };
}

function mapGoogleStart(data: ApiGoogleStartResponse): GoogleStartResult {
  if (data.status === 'authenticated' && data.session) {
    return { status: 'authenticated', session: mapAuthResult(data.session) };
  }

  if (data.status === 'needsRegistration' && data.profile?.email) {
    return {
      status: 'needsRegistration',
      profile: {
        email: data.profile.email,
        name: data.profile.name ?? '',
      },
    };
  }

  throw new Error('Resposta inválida do login Google.');
}
