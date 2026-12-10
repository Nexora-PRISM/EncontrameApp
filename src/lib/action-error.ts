import { isAxiosError } from 'axios';

import { apiErrorDisplayMessage } from '@/lib/api-errors';
import { showAlert } from '@/lib/dialog';

/**
 * Erro de uma ação (enviar, salvar, aprovar…). Falhas da API em ações já aparecem no modal global
 * (`lib/axios.ts`): aqui só entra o resto — modo demonstração e erros do próprio aparelho —, para
 * a pessoa não ver duas janelas seguidas.
 */
export function alertActionError(title: string, error: unknown) {
  if (isAxiosError(error)) return;
  showAlert(title, apiErrorDisplayMessage(error));
}
