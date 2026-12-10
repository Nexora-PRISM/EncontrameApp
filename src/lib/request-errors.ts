import { isAxiosError } from 'axios';

/**
 * Falha passageira: sem resposta (rede caiu, tempo esgotado, servidor acordando) ou erro 5xx.
 * Esse tipo de falha nunca derruba a sessão e vale nova tentativa.
 */
export function isTransientRequestError(error: unknown): boolean {
  if (!isAxiosError(error)) return false;
  const status = error.response?.status;
  return status == null || status >= 500 || status === 408 || status === 429;
}

/** Leitura (GET/HEAD): quem mostra a falha é a própria tela, não o modal global. */
export function isReadRequest(method: string | undefined): boolean {
  const value = (method ?? 'get').toLowerCase();
  return value === 'get' || value === 'head';
}
