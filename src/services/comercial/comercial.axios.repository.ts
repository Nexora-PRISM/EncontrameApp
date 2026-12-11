/**
 * Implementação real do ecossistema comercial. NÃO EXISTE AINDA NA API: o contrato está em
 * docs/evolucao/comercial/API.md e nada aqui foi testado contra um servidor. Enquanto a API não publicar esses
 * endpoints, a área fica desligada (EXPO_PUBLIC_ENABLE_COMMERCIAL) e só a demonstração (mock) roda.
 *
 * A API devolve os mesmos formatos de `comercial.types.ts`. O campo `demo` é sempre falso aqui: nenhum dado
 * vindo do servidor é marcado como demonstração pelo app.
 */
import { api } from '@/lib/axios';
import type { ComercialRepository } from '@/services/comercial/comercial.repository';
import type { CommercialActivation, MyCompany } from '@/services/comercial/comercial.types';

/** Garante `demo: false` em tudo o que veio do servidor (inclusive objetos aninhados). */
function real<T>(value: T): T {
  if (Array.isArray(value)) return value.map((item) => real(item)) as T;
  if (value && typeof value === 'object') {
    const out: Record<string, unknown> = {};
    for (const [key, item] of Object.entries(value as Record<string, unknown>)) out[key] = key === 'demo' ? false : real(item);
    return out as T;
  }
  return value;
}

const get = async <T>(url: string) => real((await api.get<T>(url)).data);
const post = async <T>(url: string, body?: unknown) => real((await api.post<T>(url, body ?? {})).data);
const put = async <T>(url: string, body: unknown) => real((await api.put<T>(url, body)).data);
const id = (value: string) => encodeURIComponent(value);

export const comercialAxiosRepository: ComercialRepository = {
  // pessoas
  feed: () => get('/Commercial/feed'),
  company: (companyId) => get(`/Commercial/company/${id(companyId)}`),
  toggleLike: (adId) => post(`/Commercial/ad/${id(adId)}/like`),
  toggleSave: (adId) => post(`/Commercial/ad/${id(adId)}/save`),
  vote: (adId, optionId) => post(`/Commercial/ad/${id(adId)}/vote`, { optionId }),
  toggleFollow: (companyId) => post(`/Commercial/company/${id(companyId)}/follow`),
  trackEvent: async (event) => {
    await api.post('/Commercial/event', event);
  },
  benefits: () => get('/Commercial/benefit'),
  toggleSaveBenefit: (benefitId) => post(`/Commercial/benefit/${id(benefitId)}/save`),
  report: (payload) => post('/Commercial/report', payload),
  impact: () => get('/Commercial/impact'),
  places: () => get('/Commercial/place'),
  activity: () => get('/Commercial/activity'),
  preferences: () => get('/Commercial/preferences'),
  savePreferences: (prefs) => put('/Commercial/preferences', prefs),

  // portal da empresa
  myCompany: async () => {
    const response = await api.get<MyCompany>('/Business/me', { validateStatus: (status) => status === 200 || status === 204 });
    return response.status === 204 ? null : real(response.data);
  },
  saveCompany: (form) => put('/Business/me', form),
  submitCompany: () => post('/Business/me/submit'),
  myCampaigns: () => get('/Business/campaign'),
  createCampaign: (payload) => post('/Business/campaign', payload),
  campaignAction: (campaignId, action) => post(`/Business/campaign/${id(campaignId)}/${action}`),
  campaignStats: (campaignId) => get(`/Business/campaign/${id(campaignId)}/stats`),
  uploadDocument: (kind, dataUrl) => post(`/Business/me/document/${id(kind)}`, { dataUrl }),
  myBenefits: () => get('/Business/benefit'),
  createBenefit: (payload) => post('/Business/benefit', payload),
  removeBenefit: (benefitId) => post(`/Business/benefit/${id(benefitId)}/remove`),
  team: () => get('/Business/team'),
  inviteMember: (payload) => post('/Business/team', payload),
  removeMember: async (memberId) => real((await api.delete(`/Business/team/${id(memberId)}`)).data),

  // painel da Nexora Prism
  adminRole: async () => (await get<{ role: Awaited<ReturnType<ComercialRepository['adminRole']>> }>('/CommercialAdmin/role')).role,
  adminCompanies: () => get('/CommercialAdmin/company'),
  decideCompany: (companyId, action, reason) => post(`/CommercialAdmin/company/${id(companyId)}/decision`, { action, reason }),
  adminCampaigns: () => get('/CommercialAdmin/campaign'),
  decideCampaign: (campaignId, action, reason) => post(`/CommercialAdmin/campaign/${id(campaignId)}/decision`, { action, reason }),
  adminBenefits: () => get('/CommercialAdmin/benefit'),
  decideBenefit: (benefitId, decision, reason) => post(`/CommercialAdmin/benefit/${id(benefitId)}/decision`, { decision, reason }),
  adminReports: () => get('/CommercialAdmin/report'),
  decideReport: (reportId, decision, reason) => post(`/CommercialAdmin/report/${id(reportId)}/decision`, { decision, reason }),
  planConfigs: () => get('/CommercialAdmin/plan'),
  savePlanConfig: (config) => put(`/CommercialAdmin/plan/${id(config.plan)}`, config),
  partnerContracts: () => get('/CommercialAdmin/partner'),
  finance: () => get('/CommercialAdmin/finance'),
  audit: () => get('/CommercialAdmin/audit'),
  activation: () => get<CommercialActivation>('/CommercialAdmin/activation'),
  setActivation: (active, reason) => put('/CommercialAdmin/activation', { active, reason }),
};
