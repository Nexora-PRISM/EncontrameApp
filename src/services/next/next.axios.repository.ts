/**
 * Implementação real dos módulos NEXT. NÃO EXISTE AINDA NA API: contrato em docs/evolucao/next/API.md; nada aqui
 * foi testado contra servidor. Enquanto isso a chave EXPO_PUBLIC_ENABLE_NEXT fica desligada em produção.
 */
import { api } from '@/lib/axios';
import type { NextRepository } from '@/services/next/next.repository';

const get = async <T>(url: string) => (await api.get<T>(url)).data;
const post = async <T>(url: string, body?: unknown) => (await api.post<T>(url, body ?? {})).data;
const put = async <T>(url: string, body: unknown) => (await api.put<T>(url, body)).data;

export const nextAxiosRepository: NextRepository = {
  alertCenter: () => get('/Notification/inbox'),
  markRead: (ids) => post('/Notification/inbox/read', { ids }),
  savePreferences: (prefs) => put('/Notification/preferences', prefs),
  guardianCases: () => get('/MissingPerson/mine'),
  guardianCase: (id) => get(`/MissingPerson/${encodeURIComponent(id)}/guardian-view`),
  guardianRequest: (caseId, type, text) => post(`/MissingPerson/${encodeURIComponent(caseId)}/request`, { type, text }),
  transparency: () => get('/Transparency/summary'),
  assistant: (text) => post('/Assistant/message', { text }),
};
