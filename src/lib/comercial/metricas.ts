/**
 * Métricas: impressões válidas, alcance, cliques, interações e conversas — sempre agregadas. Empresa nunca vê quem
 * foi: só números, e regiões com menos de MIN_GROUP pessoas aparecem como "menos de 10".
 */

export type AdEventKind = 'impressao' | 'clique' | 'curtir' | 'salvar' | 'compartilhar' | 'perfil' | 'site' | 'whatsapp' | 'cupom_consultado' | 'cupom_usado';

export type AdEvent = {
  kind: AdEventKind;
  adId: string;
  /** Chave anônima do aparelho, trocada todo dia (não identifica a pessoa). */
  viewerKey: string;
  at: number;
  /** Só impressões: fração visível (0 a 1) e por quanto tempo (ms). */
  visibleRatio?: number;
  visibleMs?: number;
  region?: string;
  /** Uso de cupom: só conta com confirmação da empresa/servidor. */
  confirmed?: boolean;
};

/** Impressão válida: pelo menos metade do anúncio na tela por pelo menos 1 segundo. */
export const isValidImpression = (event: AdEvent): boolean =>
  event.kind === 'impressao' && (event.visibleRatio ?? 0) >= 0.5 && (event.visibleMs ?? 0) >= 1000;

export const METRIC_RULES = {
  /** Mesmo aparelho, mesmo anúncio, mesma ação: conta uma vez a cada 30 minutos. */
  dedupeWindowMs: 30 * 60 * 1000,
  /** Clique em menos de 0,3 s depois de aparecer é automático demais para contar. */
  minDwellMs: 300,
  /** Mais de 20 cliques por minuto do mesmo aparelho: tráfego automatizado, nada desse aparelho conta no minuto. */
  maxClicksPerMinute: 20,
  minGroup: 10,
} as const;

const INTERACTIONS: readonly AdEventKind[] = ['curtir', 'salvar', 'compartilhar', 'perfil', 'site', 'whatsapp', 'cupom_consultado'];

export type AdReport = {
  impressions: number;
  reach: number;
  clicks: number;
  interactions: number;
  shares: number;
  saves: number;
  profileVisits: number;
  siteVisits: number;
  conversations: number;
  couponsViewed: number;
  couponsUsed: number;
  invalidDiscarded: number;
};

/** Junta os eventos válidos de um anúncio. Inválidos (curtos, repetidos, automáticos) só entram na contagem de descarte. */
export function aggregateAdEvents(events: AdEvent[]): AdReport {
  const sorted = [...events].sort((a, b) => a.at - b.at);
  const lastCounted = new Map<string, number>();
  const firstSeen = new Map<string, number>();
  const clicksPerMinute = new Map<string, number>();
  const report: AdReport = {
    impressions: 0,
    reach: 0,
    clicks: 0,
    interactions: 0,
    shares: 0,
    saves: 0,
    profileVisits: 0,
    siteVisits: 0,
    conversations: 0,
    couponsViewed: 0,
    couponsUsed: 0,
    invalidDiscarded: 0,
  };
  const reached = new Set<string>();

  for (const event of sorted) {
    if (event.kind === 'impressao') {
      if (!isValidImpression(event)) {
        report.invalidDiscarded += 1;
        continue;
      }
      if (!firstSeen.has(`${event.adId}|${event.viewerKey}`)) firstSeen.set(`${event.adId}|${event.viewerKey}`, event.at);
    }
    if (event.kind === 'clique') {
      const minuteKey = `${event.viewerKey}|${Math.floor(event.at / 60000)}`;
      const count = (clicksPerMinute.get(minuteKey) ?? 0) + 1;
      clicksPerMinute.set(minuteKey, count);
      const seen = firstSeen.get(`${event.adId}|${event.viewerKey}`);
      if (count > METRIC_RULES.maxClicksPerMinute || seen == null || event.at - seen < METRIC_RULES.minDwellMs) {
        report.invalidDiscarded += 1;
        continue;
      }
    }
    if (event.kind === 'cupom_usado' && event.confirmed !== true) {
      report.invalidDiscarded += 1;
      continue;
    }
    const key = `${event.kind}|${event.adId}|${event.viewerKey}`;
    const last = lastCounted.get(key);
    if (last != null && event.at - last < METRIC_RULES.dedupeWindowMs) {
      report.invalidDiscarded += 1;
      continue;
    }
    lastCounted.set(key, event.at);

    switch (event.kind) {
      case 'impressao':
        report.impressions += 1;
        reached.add(event.viewerKey);
        break;
      case 'clique':
        report.clicks += 1;
        break;
      case 'cupom_usado':
        report.couponsUsed += 1;
        break;
      default:
        break;
    }
    if (INTERACTIONS.includes(event.kind)) report.interactions += 1;
    if (event.kind === 'compartilhar') report.shares += 1;
    if (event.kind === 'salvar') report.saves += 1;
    if (event.kind === 'perfil') report.profileVisits += 1;
    if (event.kind === 'site') report.siteVisits += 1;
    if (event.kind === 'whatsapp') report.conversations += 1;
    if (event.kind === 'cupom_consultado') report.couponsViewed += 1;
  }
  report.reach = reached.size;
  return report;
}

/** Desempenho por região: grupos pequenos viram "menos de 10" para ninguém ser identificado. */
export function regionBreakdown(events: AdEvent[]): { region: string; reach: number | 'menos_de_10' }[] {
  const byRegion = new Map<string, Set<string>>();
  for (const event of events) {
    if (!isValidImpression(event) || !event.region) continue;
    const set = byRegion.get(event.region) ?? new Set<string>();
    set.add(event.viewerKey);
    byRegion.set(event.region, set);
  }
  return [...byRegion.entries()]
    .map(([region, viewers]) => ({ region, reach: viewers.size < METRIC_RULES.minGroup ? ('menos_de_10' as const) : viewers.size }))
    .sort((a, b) => a.region.localeCompare(b.region));
}

/** Taxa de cliques (%), com uma casa; sem impressões, null (nunca inventa número). */
export const clickRate = (report: AdReport): number | null =>
  report.impressions === 0 ? null : Math.round((report.clicks / report.impressions) * 1000) / 10;
