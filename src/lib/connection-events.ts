/**
 * Avisos de conexão com a API para a faixa "Sem conexão" (components/connection-banner.tsx).
 * Leituras que falham por rede não abrem mais o modal de erro: o React Query tenta de novo e,
 * se continuar falhando, aparece só uma faixa discreta com "Tentar de novo".
 */
type Listener = (problem: boolean) => void;

const listeners = new Set<Listener>();
let problem = false;

export function reportConnectionProblem() {
  if (problem) return;
  problem = true;
  listeners.forEach((listener) => listener(true));
}

export function reportConnectionOk() {
  if (!problem) return;
  problem = false;
  listeners.forEach((listener) => listener(false));
}

export function hasConnectionProblem() {
  return problem;
}

export function subscribeConnection(listener: Listener): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}
