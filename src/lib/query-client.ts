import { QueryClient } from '@tanstack/react-query';
import { isAxiosError } from 'axios';

/**
 * Cliente único do React Query, provido no layout raiz.
 * Falha passageira (rede, tempo esgotado, servidor acordando, 5xx) tenta mais duas vezes;
 * resposta 4xx não adianta repetir.
 */
export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: (failureCount, error) => {
        const status = isAxiosError(error) ? error.response?.status : undefined;
        if (status != null && status >= 400 && status < 500 && status !== 408 && status !== 429) {
          return false;
        }
        return failureCount < 2;
      },
      staleTime: 1000 * 60,
    },
  },
});
