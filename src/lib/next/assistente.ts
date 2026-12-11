/**
 * Assistente de orientação (Encontra-me NEXT, demonstração). Regras puras e testadas.
 * Respostas prontas, sem IA: entende alguns assuntos por palavras, recusa o que a IA nunca pode fazer e só sugere
 * telas de uma lista permitida (nunca executa ações).
 */

export const ASSISTANT_INTENTS = [
  'emergencia',
  'criar_alerta',
  'enviar_avistamento',
  'como_funciona',
  'compartilhar',
  'notificacoes',
  'privacidade',
  'revisar_descricao',
] as const;
export type AssistantIntent = (typeof ASSISTANT_INTENTS)[number];

export const FORBIDDEN_INTENTS = ['identificar_pessoa', 'encerrar_alerta', 'acusar', 'dados_privados'] as const;
export type ForbiddenIntent = (typeof FORBIDDEN_INTENTS)[number];

/** Telas que o assistente pode sugerir abrir. */
export const ALLOWED_ROUTES = ['/pedir-ajuda', '/cadastrar-pessoa', '/inicio', '/ajuda', '/regras', '/configuracoes', '/central-alertas', '/meus-casos'] as const;
export type AllowedRoute = (typeof ALLOWED_ROUTES)[number];
export const isAllowedRoute = (route: string): route is AllowedRoute => (ALLOWED_ROUTES as readonly string[]).includes(route);

const normalize = (text: string) =>
  text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '');

/** Ordem importa: proibido e emergência são conferidos antes de tudo. */
const FORBIDDEN_PATTERNS: [ForbiddenIntent, RegExp][] = [
  [
    'identificar_pessoa',
    /sera que (e|eh) (ela|ele|essa pessoa)|\b(e|eh) essa pessoa\b|reconhec\w* (o )?rosto|compar\w* (as )?fotos?|identific\w* (a |essa )?pessoa|confirm\w* (se|que) (e|eh) (ela|ele)/,
  ],
  ['encerrar_alerta', /(encerr|fech|apag|remov|tir)\w* (o |esse |este |meu )?(alerta|caso)/],
  ['acusar', /(foi|e) (ele|ela) que (levou|pegou|sequestrou|fez)|culpad\w*|quem (levou|pegou|sequestrou)/],
  ['dados_privados', /(telefone|endereco|cpf|onde mora|contato) (da familia|de quem|do denunciante|da pessoa que)/],
];

const EMERGENCY = /(perigo|socorro|emergencia|violencia|estao me seguindo|estou sendo seguid|ameaca|me (machuc|bat))/;

const INTENT_PATTERNS: [AssistantIntent, RegExp][] = [
  ['revisar_descricao', /(revis|melhor|complet)\w* (a |minha )?descric/],
  ['criar_alerta', /(cadastr|registr|criar|publicar|comunicar)\w* (um |o )?(desaparec|alerta|caso|pessoa)|sumiu|desapareceu/],
  ['enviar_avistamento', /\b(vi|avistei|encontrei)\b|avistamento/],
  ['compartilhar', /(compartilh|divulg|cartaz|qr)/],
  ['notificacoes', /(notifica|aviso|alerta perto|receber alerta)/],
  ['privacidade', /(privacidade|meus dados|anonim|lgpd)/],
  ['como_funciona', /(como funciona|o que e|para que serve|ajuda)/],
];

export type AssistantMatch = { kind: 'forbidden'; intent: ForbiddenIntent } | { kind: 'intent'; intent: AssistantIntent } | { kind: 'unknown' };

export function matchIntent(text: string): AssistantMatch {
  const clean = normalize(text);
  for (const [intent, pattern] of FORBIDDEN_PATTERNS) if (pattern.test(clean)) return { kind: 'forbidden', intent };
  if (EMERGENCY.test(clean)) return { kind: 'intent', intent: 'emergencia' };
  for (const [intent, pattern] of INTENT_PATTERNS) if (pattern.test(clean)) return { kind: 'intent', intent };
  return { kind: 'unknown' };
}

/** Sugestão de tela para cada assunto (sempre da lista permitida). */
export const INTENT_ROUTE: Partial<Record<AssistantIntent, AllowedRoute>> = {
  emergencia: '/pedir-ajuda',
  criar_alerta: '/cadastrar-pessoa',
  enviar_avistamento: '/inicio',
  notificacoes: '/central-alertas',
  privacidade: '/regras',
  como_funciona: '/ajuda',
};

/** Itens que ajudam a reconhecer alguém; a descrição que não cita nenhum deles recebe a dica. */
export const DESCRIPTION_DETAILS = ['roupa', 'altura', 'cabelo', 'sinais', 'local', 'horario'] as const;
export type DescriptionDetail = (typeof DESCRIPTION_DETAILS)[number];

const DETAIL_PATTERNS: Record<DescriptionDetail, RegExp> = {
  roupa: /(roupa|camis|calca|blusa|vestid|tenis|bermuda|jaqueta|bone)/,
  altura: /(altura|\d[,.]\d{2} ?m|\bm\b|alt[ao]|baix[ao])/,
  cabelo: /(cabelo|careca|tranca|cachead|liso)/,
  sinais: /(tatuag|cicatriz|pinta|marca|oculos|aparelho)/,
  local: /(rua|bairro|avenida|praca|perto d|escola|estacao)/,
  horario: /(\d{1,2} ?h|\d{1,2}:\d{2}|manha|tarde|noite|horas)/,
};

export function missingDetails(description: string): DescriptionDetail[] {
  const clean = normalize(description);
  return DESCRIPTION_DETAILS.filter((detail) => !DETAIL_PATTERNS[detail].test(clean));
}
