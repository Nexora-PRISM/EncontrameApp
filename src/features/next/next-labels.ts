import type { MaterialCommunityIcons } from '@expo/vector-icons';

import { msg } from '@/lib/i18n-msg';
import type { AlertCategory, AlertFrequency, AlertSound, AlertType } from '@/lib/next/central-alertas';
import type { MapLayer, MapStatusFilter } from '@/lib/next/mapa-inteligente';
import type { GuardianCaseStatus, GuardianRequestStatus, GuardianRequestType, GuardianSighting } from '@/lib/next/painel-familia';
import type { Indicator } from '@/lib/next/transparencia';

type IconName = keyof typeof MaterialCommunityIcons.glyphMap;

/** Aviso fixo de todas as telas do NEXT. */
export const NEXT_DEMO_NOTICE = msg('Demonstração de uma atualização futura. Os dados são fictícios e nada é enviado a ninguém.');

export const ALERT_CATEGORY_LABEL: Record<AlertCategory, string> = {
  desaparecimentos: msg('Desaparecimentos perto de você'),
  casos_acompanhados: msg('Casos que você acompanha'),
  avisos_seguranca: msg('Avisos de segurança'),
  resumos: msg('Resumo do dia'),
};

export const ALERT_TYPE_ICON: Record<AlertType, IconName> = {
  caso_perto: 'map-marker-alert-outline',
  novo_caso_regiao: 'account-search-outline',
  atualizacao_caso: 'update',
  avistamento_caso: 'eye-check-outline',
  aviso_seguranca: 'shield-alert-outline',
  resumo: 'text-box-outline',
};

export const FREQUENCY_LABEL: Record<AlertFrequency, string> = {
  imediato: msg('Na hora'),
  resumo_diario: msg('Resumo diário'),
};

export const SOUND_LABEL: Record<AlertSound, string> = {
  padrao: msg('Som'),
  vibrar: msg('Vibrar'),
  silencioso: msg('Silencioso'),
};

export const CASE_STATUS_LABEL: Record<GuardianCaseStatus, string> = {
  procurado: msg('Procurando'),
  alerta: msg('Alerta'),
  encontrado: msg('Encontrado'),
  pausado: msg('Divulgação pausada'),
};

export const SIGHTING_STATUS_LABEL: Record<GuardianSighting['status'], string> = {
  em_analise: msg('Em análise'),
  confirmado: msg('Confirmado pela equipe'),
  descartado: msg('Descartado'),
};

export const REQUEST_TYPE_LABEL: Record<GuardianRequestType, string> = {
  correcao: msg('Corrigir uma informação'),
  encerramento_encontrado: msg('A pessoa foi encontrada'),
  pausar_divulgacao: msg('Pausar a divulgação'),
};

export const REQUEST_STATUS_LABEL: Record<GuardianRequestStatus, string> = {
  aberto: msg('Em análise'),
  atendido: msg('Atendido'),
  recusado: msg('Recusado'),
};

export const INDICATOR_GROUP_LABEL: Record<Indicator['group'], string> = {
  alertas: msg('Alertas'),
  comunidade: msg('Comunidade'),
  divulgacao: msg('Divulgação'),
  apoio: msg('Apoio'),
  campanhas: msg('Campanhas sociais'),
};

export const MAP_LAYER_LABEL: Record<MapLayer, string> = {
  padrao: msg('Padrão'),
  satelite: msg('Satélite'),
  relevo: msg('Relevo'),
};

export const MAP_STATUS_LABEL: Record<MapStatusFilter, string> = {
  todos: msg('Todos'),
  procurando: msg('Procurando'),
  alerta: msg('Alerta'),
  encontrado: msg('Encontrados'),
};

/**
 * Perguntas prontas do assistente. O texto em português é o que vai para as regras (que entendem português);
 * a tela mostra a tradução.
 */
export const ASSISTANT_SUGGESTIONS = [
  msg('Como comunicar um desaparecimento?'),
  msg('Vi alguém parecido com um caso'),
  msg('Como divulgar um caso?'),
  msg('Revisar a descrição'),
  msg('Como receber avisos perto de mim?'),
  msg('Meus dados ficam seguros?'),
];

/** Os módulos da demonstração, na ordem do hub. */
export const NEXT_MODULES: { route: string; icon: IconName; title: string; text: string; account: boolean }[] = [
  {
    route: '/central-alertas',
    icon: 'bell-badge-outline',
    title: msg('Central de alertas'),
    text: msg('Histórico dos avisos e o que, onde e como você quer receber.'),
    account: true,
  },
  {
    route: '/meus-casos',
    icon: 'folder-account-outline',
    title: msg('Painel da família'),
    text: msg('Para quem cadastrou um caso: avistamentos, atualizações e pedidos à equipe.'),
    account: true,
  },
  {
    route: '/mapa-inteligente',
    icon: 'map-search-outline',
    title: msg('Mapa inteligente'),
    text: msg('Relevo, filtro por situação e agrupamento dos pins próximos.'),
    account: false,
  },
  {
    route: '/assistente',
    icon: 'message-question-outline',
    title: msg('Assistente de orientação'),
    text: msg('Respostas prontas que levam à tela certa. Não é IA.'),
    account: false,
  },
  {
    route: '/transparencia',
    icon: 'chart-box-outline',
    title: msg('Transparência'),
    text: msg('Números do app, sempre dizendo se são medidos ou estimados.'),
    account: false,
  },
];
