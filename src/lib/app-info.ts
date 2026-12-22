import Constants from 'expo-constants';

import { msg } from '@/lib/i18n-msg';

/** Dados institucionais exibidos em "Sobre", Configurações e Ajuda. */
export const AppInfo = {
  name: 'Encontra-me',
  slogan: 'para que nenhuma história termine em silêncio',
  company: 'Nexora Prism',
  companyLine: 'Um produto da Nexora Prism.',
  /** Linha pequena acima da logo da empresa (assinatura no rodapé, como o "from Meta"). Não traduzir. */
  companyFrom: 'Um produto da',
  mission:
    msg('Mobilização social para encontrar pessoas desaparecidas, com prioridade para a proteção de crianças e mulheres — e aberta a toda a sociedade.'),
  companySite: 'https://nexoraprism.com.br',
  supportEmail: 'adm@nexoraprism.com.br',
  childSafetyContact: 'Gabriel Henrique',
  /** Página HTML pública (Play Store e link dentro do app). */
  privacyPolicyUrl: 'https://encontrame.nexoraprism.com.br/privacidade',
  /** Termos de uso e declaração de comerciante (Play Console e link dentro do app). */
  termsOfServiceUrl: 'https://encontrame.nexoraprism.com.br/termos',
} as const;

/** Versão do app definida em app.json (`expo.version`). */
export function appVersion(): string {
  return Constants.expoConfig?.version ?? '—';
}
