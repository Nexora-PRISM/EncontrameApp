/**
 * Demonstração do Encontra-me NEXT. Tudo fictício e só na memória do aparelho. As regras são as de `@/lib/next`
 * (as mesmas que a API vai usar): ordem e repetição de avisos, o que a família vê, transparência e assistente.
 */
import { ALLOWED_ROUTES, INTENT_ROUTE, matchIntent, missingDetails, type AllowedRoute, type AssistantIntent, type ForbiddenIntent } from '@/lib/next/assistente';
import { DEFAULT_ALERT_PREFERENCES, dedupeInbox, sortInbox, validateAlertPreferences, type AlertPreferences } from '@/lib/next/central-alertas';
import {
  formatProtocol,
  guardianSightingView,
  validateGuardianRequest,
  type GuardianRequestType,
  type RawSighting,
} from '@/lib/next/painel-familia';
import { publishable, type Indicator } from '@/lib/next/transparencia';
import { msg } from '@/lib/i18n-msg';
import type { NextRepository } from '@/services/next/next.repository';
import type { GuardianCaseDetail, GuardianRequest, InboxItem } from '@/services/next/next.types';

const HOUR = 60 * 60 * 1000;
const ago = (hours: number) => new Date(Date.now() - hours * HOUR).toISOString();
const wait = () => new Promise((resolve) => setTimeout(resolve, 200));
const clone = <T>(value: T): T => JSON.parse(JSON.stringify(value)) as T;

export class NextDemoError extends Error {}
function fail(text: string): never {
  throw new NextDemoError(text);
}

// ---------------------------------------------------------------- central de alertas

const TITLES = {
  caso_perto: msg('Novo caso perto de você'),
  novo_caso_regiao: msg('Novo caso na sua região'),
  atualizacao_caso: msg('Atualização num caso que você acompanha'),
  avistamento_caso: msg('Novo avistamento num caso que você acompanha'),
  aviso_seguranca: msg('Novo aviso de segurança perto de você'),
  resumo: msg('Resumo do dia'),
} as const;

const BODIES = {
  caso_perto: msg('Toque para ver o caso e ajudar a divulgar.'),
  novo_caso_regiao: msg('Um caso novo foi aprovado pela equipe na sua região.'),
  atualizacao_caso: msg('A situação do caso mudou. Toque para ver.'),
  avistamento_caso: msg('A equipe confirmou um novo avistamento.'),
  aviso_seguranca: msg('Um aviso sobre o lugar foi confirmado por moradores.'),
  resumo: msg('Casos novos e atualizações da sua região nas últimas 24 horas.'),
} as const;

const item = (id: string, type: InboxItem['type'], personId: string | null, hours: number, read: boolean): InboxItem => ({
  id,
  type,
  personId,
  createdAt: ago(hours),
  read,
  title: TITLES[type],
  body: BODIES[type],
  demo: true,
});

let inbox: InboxItem[] = [
  item('n1', 'caso_perto', 'p2', 1, false),
  item('n2', 'avistamento_caso', 'p1', 3, false),
  item('n3', 'atualizacao_caso', 'p1', 4, true),
  item('n4', 'atualizacao_caso', 'p1', 7, true),
  item('n5', 'aviso_seguranca', null, 26, true),
  item('n6', 'resumo', null, 30, true),
  item('n7', 'novo_caso_regiao', 'p4', 50, true),
];
let preferences: AlertPreferences = clone(DEFAULT_ALERT_PREFERENCES);

const center = () => ({ items: sortInbox(dedupeInbox(inbox)), preferences: clone(preferences) });

// ---------------------------------------------------------------- painel da família

const rawSightings: RawSighting[] = [
  {
    id: 'r1',
    createdAt: ago(5),
    status: 'em_analise',
    neighborhood: 'Pampulha',
    city: 'Belo Horizonte',
    latitude: -19.851,
    longitude: -43.968,
    description: 'Relato fictício de demonstração.',
    reporterName: 'Pessoa que relatou (exemplo)',
    reporterPhone: '(31) 90000-0000',
    reporterId: 'u-exemplo',
  },
  {
    id: 'r2',
    createdAt: ago(30),
    status: 'confirmado',
    neighborhood: 'Centro',
    city: 'Belo Horizonte',
    latitude: -19.919,
    longitude: -43.938,
    description: 'Vista perto da estação, de mochila azul (exemplo).',
    reporterName: 'Outra pessoa (exemplo)',
    reporterId: 'u-exemplo-2',
  },
  {
    id: 'r3',
    createdAt: ago(52),
    status: 'descartado',
    neighborhood: 'Savassi',
    city: 'Belo Horizonte',
    latitude: -19.935,
    longitude: -43.934,
    description: 'Relato fictício descartado pela equipe.',
    reporterId: 'u-exemplo-3',
  },
];

let requests: GuardianRequest[] = [];
let requestSeq = 101;

const guardianCase = () => ({
  id: 'g1',
  personId: 'p2',
  name: 'Fulana de Souza (exemplo)',
  status: 'procurado' as const,
  since: ago(24 * 6),
  city: 'Belo Horizonte',
  demo: true,
});

const UPDATES = [
  { hours: 24 * 6, text: msg('Caso cadastrado e enviado para a equipe.') },
  { hours: 24 * 6 - 3, text: msg('Caso aprovado e publicado.') },
  { hours: 30, text: msg('Avistamento confirmado pela equipe.') },
  { hours: 5, text: msg('Novo relato recebido, em análise.') },
];

// ---------------------------------------------------------------- transparência

const INDICATORS: Indicator[] = [
  { id: 't1', group: 'alertas', label: msg('Alertas publicados'), value: 128, kind: 'medido', source: msg('Cadastros aprovados pela equipe'), method: null, updatedAt: ago(2) },
  { id: 't2', group: 'alertas', label: msg('Casos encerrados como "Encontrado"'), value: 41, kind: 'medido', source: msg('Cadastros aprovados pela equipe'), method: null, updatedAt: ago(2) },
  { id: 't3', group: 'comunidade', label: msg('Avistamentos recebidos'), value: 356, kind: 'medido', source: msg('Relatos enviados pelo app'), method: null, updatedAt: ago(2) },
  { id: 't4', group: 'comunidade', label: msg('Avistamentos em análise agora'), value: 7, kind: 'medido', source: msg('Relatos enviados pelo app'), method: null, updatedAt: ago(2) },
  { id: 't5', group: 'divulgacao', label: msg('Alcance das divulgações'), value: 48000, kind: 'estimado', source: msg('Compartilhamentos feitos pelo app'), method: msg('Compartilhamentos multiplicados pela média de visualizações por link'), updatedAt: ago(2) },
  { id: 't6', group: 'apoio', label: msg('Empresas apoiadoras autorizadas'), value: 3, kind: 'medido', source: msg('Contratos e autorizações de marca'), method: null, updatedAt: ago(2) },
  { id: 't7', group: 'campanhas', label: msg('Campanhas sociais realizadas'), value: 2, kind: 'medido', source: msg('Registro da equipe'), method: null, updatedAt: ago(2) },
  // Estimativa sem método: a regra impede a publicação (não aparece na tela).
  { id: 't8', group: 'divulgacao', label: msg('Pessoas alcançadas nas ruas'), value: 90000, kind: 'estimado', source: msg('Cartazes'), method: null, updatedAt: ago(2) },
];

// ---------------------------------------------------------------- assistente (respostas prontas, sem IA)

const ANSWERS: Record<AssistantIntent, string> = {
  emergencia: msg('Se você está em perigo agora, ligue 190 (Polícia). Violência contra a mulher: 180. O botão abaixo abre o "Pedir ajuda".'),
  criar_alerta: msg('Para comunicar um desaparecimento, use "Cadastrar". Tenha em mãos uma foto recente, a roupa que a pessoa usava, onde e quando foi vista pela última vez. Para menores de 18, o boletim de ocorrência é obrigatório. Avise também a polícia: o app não avisa as autoridades sozinho.'),
  enviar_avistamento: msg('Abra o caso no mapa ou na busca e toque em "Vi essa pessoa por perto". Conte onde, quando e como a pessoa estava. Não se aproxime se houver risco: ligue 190.'),
  como_funciona: msg('O Encontra-me mostra casos de pessoas desaparecidas aprovados pela equipe, recebe avistamentos e ajuda a divulgar. A Central de Ajuda tem as respostas completas.'),
  compartilhar: msg('Na página do caso, use "Divulgar este caso" ou o cartaz com QR Code. O link sempre mostra a situação atual do caso.'),
  notificacoes: msg('Na Central de alertas você escolhe a região, os tipos de aviso, a frequência e o som. Avisos de desaparecimento vêm sempre primeiro.'),
  privacidade: msg('O uso do app não é anônimo, e dados podem ser entregues às autoridades com ordem judicial. Seus dados não são vendidos. As regras completas estão em "Regras de uso e privacidade".'),
  revisar_descricao: msg('Cole aqui a descrição da pessoa que eu aponto o que costuma ajudar a reconhecer: roupa, altura, cabelo, sinais, local e horário.'),
};

const ROUTE_LABEL: Record<AllowedRoute, string> = {
  '/pedir-ajuda': msg('Abrir "Pedir ajuda"'),
  '/cadastrar-pessoa': msg('Abrir "Cadastrar"'),
  '/inicio': msg('Ir para o mapa'),
  '/ajuda': msg('Abrir a Central de Ajuda'),
  '/regras': msg('Ver regras e privacidade'),
  '/configuracoes': msg('Abrir Configurações'),
  '/central-alertas': msg('Abrir a Central de alertas'),
  '/meus-casos': msg('Abrir Meus casos'),
};

const REFUSALS: Record<ForbiddenIntent, string> = {
  identificar_pessoa: msg('Não consigo confirmar se uma pessoa é quem está desaparecida, nem comparar rostos. Se você acha que viu alguém, envie um avistamento: a equipe e as autoridades analisam.'),
  encerrar_alerta: msg('Eu não encerro alertas. Quem cadastrou pode pedir o encerramento em "Meus casos", e a equipe confirma antes.'),
  acusar: msg('Não posso apontar culpados. Se você tem uma informação sobre o caso, procure a polícia (190) ou envie um avistamento.'),
  dados_privados: msg('Não compartilho dados pessoais de famílias nem de quem relatou. Para falar sobre um caso, use o próprio caso no app.'),
};

const REFUSAL_ROUTE: Partial<Record<ForbiddenIntent, AllowedRoute>> = { encerrar_alerta: '/meus-casos' };

const DETAIL_LABEL = {
  roupa: msg('roupa'),
  altura: msg('altura'),
  cabelo: msg('cabelo'),
  sinais: msg('sinais (tatuagem, cicatriz, óculos)'),
  local: msg('local'),
  horario: msg('horário'),
} as const;

/** Última pergunta foi "revisar descrição": a próxima mensagem é tratada como a descrição. */
let awaitingDescription = false;

export const nextMockRepository: NextRepository = {
  async alertCenter() {
    await wait();
    return center();
  },

  async markRead(ids) {
    await wait();
    inbox = inbox.map((entry) => (ids.includes(entry.id) || ids.length === 0 ? { ...entry, read: true } : entry));
    return center();
  },

  async savePreferences(prefs) {
    await wait();
    if (validateAlertPreferences(prefs).length > 0) fail(msg('Confira as preferências.'));
    preferences = clone(prefs);
    return center();
  },

  async guardianCases() {
    await wait();
    return [guardianCase()];
  },

  async guardianCase(id) {
    await wait();
    if (id !== 'g1') fail(msg('Caso não encontrado.'));
    const detail: GuardianCaseDetail = {
      ...guardianCase(),
      // O servidor tira de cada relato quem relatou e o local exato antes de mandar para a família.
      sightings: rawSightings.map(guardianSightingView),
      updates: UPDATES.map((update) => ({ at: ago(update.hours), text: update.text })),
      requests: clone(requests),
    };
    return detail;
  },

  async guardianRequest(caseId, type: GuardianRequestType, text) {
    await wait();
    if (caseId !== 'g1') fail(msg('Caso não encontrado.'));
    const open = requests.filter((r) => r.status === 'aberto').map((r) => r.type);
    if (validateGuardianRequest(type, text, guardianCase().status, open).length > 0) fail(msg('Confira o pedido.'));
    const createdAt = new Date().toISOString();
    const id = `req-${requestSeq++}`;
    const request: GuardianRequest = { id, type, text: text.trim(), status: 'aberto', createdAt, protocol: formatProtocol(id, createdAt), answer: null };
    requests = [request, ...requests];
    return clone(request);
  },

  async transparency() {
    await wait();
    return { period: msg('Últimos 30 dias (exemplo)'), updatedAt: ago(2), indicators: publishable(INDICATORS), demo: true };
  },

  async assistant(text) {
    await wait();
    if (awaitingDescription) {
      awaitingDescription = false;
      const missing = missingDetails(text);
      return {
        text: missing.length === 0 ? msg('A descrição está completa. Confira também se a foto é recente e nítida.') : msg('Pode ajudar incluir:'),
        route: null,
        routeLabel: null,
        refused: false,
        details: missing.map((detail) => DETAIL_LABEL[detail]),
        demo: true,
      };
    }
    const match = matchIntent(text);
    if (match.kind === 'forbidden') {
      const route = REFUSAL_ROUTE[match.intent] ?? null;
      return { text: REFUSALS[match.intent], route, routeLabel: route ? ROUTE_LABEL[route] : null, refused: true, details: [], demo: true };
    }
    if (match.kind === 'unknown') {
      return {
        text: msg('Ainda não sei responder isso. Posso ajudar a comunicar um desaparecimento, enviar um avistamento, divulgar um caso, ajustar avisos ou revisar uma descrição.'),
        route: '/ajuda',
        routeLabel: ROUTE_LABEL['/ajuda'],
        refused: false,
        details: [],
        demo: true,
      };
    }
    if (match.intent === 'revisar_descricao') awaitingDescription = true;
    const route = INTENT_ROUTE[match.intent] ?? null;
    return {
      text: ANSWERS[match.intent],
      route: route && (ALLOWED_ROUTES as readonly string[]).includes(route) ? route : null,
      routeLabel: route ? ROUTE_LABEL[route] : null,
      refused: false,
      details: [],
      demo: true,
    };
  },
};
