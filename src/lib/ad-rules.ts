/** Primeiro item da fila continua sendo conteúdo; anúncio entra depois de N itens. */
export const FEED_AD_EVERY = 5;
/** Teto de anúncios no carrossel e na lista aberta de alertas. */
export const FEED_AD_MAX = 2;
/** Primeiro anúncio no chat depois desta quantidade de respostas da Sofia. */
export const CHAT_AD_FIRST_AFTER = 3;
/** Depois do primeiro, um anúncio a cada N respostas. */
export const CHAT_AD_EVERY = 4;
/** Teto de anúncios numa conversa aberta. */
export const CHAT_AD_MAX = 2;

export type FeedEntry<T> =
  | { kind: 'item'; id: string; item: T }
  | { kind: 'ad'; id: string; slot: number };

/**
 * Intercala anúncios numa fila. O primeiro item nunca é anúncio.
 * Sem itens, a fila fica vazia (não mostra anúncio sozinho).
 */
export function insertFeedAds<T>(
  items: readonly T[],
  idOf: (item: T) => string,
  every = FEED_AD_EVERY,
  maxAds = FEED_AD_MAX,
): FeedEntry<T>[] {
  if (items.length === 0 || every < 1 || maxAds < 1) {
    return items.map((item) => ({ kind: 'item', id: idOf(item), item }));
  }

  const out: FeedEntry<T>[] = [];
  let ads = 0;

  items.forEach((item, index) => {
    out.push({ kind: 'item', id: idOf(item), item });
    const seen = index + 1;
    const hasMoreAfter = seen < items.length;
    if (ads < maxAds && seen % every === 0 && hasMoreAfter) {
      ads += 1;
      out.push({ kind: 'ad', id: `ad-${ads}`, slot: ads });
    }
  });

  return out;
}

/** Quantos anúncios cabem depois de N respostas da Sofia. */
export function chatAdCountForReplies(assistantReplies: number): number {
  if (assistantReplies < CHAT_AD_FIRST_AFTER) return 0;
  const extra = Math.floor((assistantReplies - CHAT_AD_FIRST_AFTER) / CHAT_AD_EVERY);
  return Math.min(CHAT_AD_MAX, 1 + extra);
}

const EMERGENCY_HINT =
  /\b(190|192|193|188|180|100|cvv|samu|bombeiros?|pol[ií]cia)\b|emerg[eê]ncia|em perigo/i;

/** Expressões de risco próprio — o mesmo critério de acolhimento do chat. */
const SUPPORT_HINT =
  /quero morrer|vou me matar|me matar|tirar (a )?minha vida|acabar com (a )?minha vida|n[aã]o quero mais viver|n[aã]o aguento mais viver|sem vontade de viver|penso em suic[ií]dio|pensando em suic[ií]dio|pensando em me matar|quero sumir para sempre|quero me cortar/i;

/**
 * Acolhimento, crise ou emergência: o chat não recebe anúncio naquela troca.
 * Analisa o texto da pessoa e o da Sofia.
 */
export function isSensitiveChatTurn(userText: string, assistantText: string): boolean {
  const combined = `${userText} ${assistantText}`;
  return SUPPORT_HINT.test(combined) || EMERGENCY_HINT.test(combined);
}
