/**
 * Central de alertas (Encontra-me NEXT, demonstração). Regras puras e testadas, sem dependências.
 * Desaparecimento sempre primeiro; nada comercial entra aqui; textos nunca trazem nome, idade ou foto.
 */

export const ALERT_TYPES = ['caso_perto', 'novo_caso_regiao', 'atualizacao_caso', 'avistamento_caso', 'aviso_seguranca', 'resumo'] as const;
export type AlertType = (typeof ALERT_TYPES)[number];

export const ALERT_CATEGORIES = ['desaparecimentos', 'casos_acompanhados', 'avisos_seguranca', 'resumos'] as const;
export type AlertCategory = (typeof ALERT_CATEGORIES)[number];

export const ALERT_CATEGORY: Record<AlertType, AlertCategory> = {
  caso_perto: 'desaparecimentos',
  novo_caso_regiao: 'desaparecimentos',
  atualizacao_caso: 'casos_acompanhados',
  avistamento_caso: 'casos_acompanhados',
  aviso_seguranca: 'avisos_seguranca',
  resumo: 'resumos',
};

/** Só alerta de desaparecimento é urgente. Nunca há tipo comercial na central. */
export const isUrgent = (type: AlertType) => ALERT_CATEGORY[type] === 'desaparecimentos';

export type AlertItem = { id: string; type: AlertType; personId: string | null; createdAt: string; read: boolean };

/** Urgentes primeiro; depois o mais recente. */
export function sortInbox<T extends AlertItem>(items: readonly T[]): T[] {
  return [...items].sort(
    (a, b) => Number(isUrgent(b.type)) - Number(isUrgent(a.type)) || new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
  );
}

/** Mesmo tipo e mesmo caso em até 6 horas vira um item só (sem repetir aviso). */
export const DEDUPE_WINDOW_MS = 6 * 60 * 60 * 1000;

export function dedupeInbox<T extends AlertItem>(items: readonly T[]): (T & { repeated: number })[] {
  const ordered = [...items].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  const kept: (T & { repeated: number })[] = [];
  for (const item of ordered) {
    const twin = kept.find(
      (k) =>
        k.type === item.type &&
        k.personId != null &&
        k.personId === item.personId &&
        new Date(k.createdAt).getTime() - new Date(item.createdAt).getTime() <= DEDUPE_WINDOW_MS,
    );
    if (twin) twin.repeated += 1;
    else kept.push({ ...item, repeated: 0 });
  }
  return kept;
}

export const ALERT_FREQUENCIES = ['imediato', 'resumo_diario'] as const;
export type AlertFrequency = (typeof ALERT_FREQUENCIES)[number];
export const ALERT_SOUNDS = ['padrao', 'vibrar', 'silencioso'] as const;
export type AlertSound = (typeof ALERT_SOUNDS)[number];
export const ALERT_RADII_KM = [5, 10, 25] as const;

export type AlertPreferences = {
  /** Região escolhida (cidade e bairro) ou a localização do aparelho no momento do aviso. */
  regionMode: 'minha_localizacao' | 'regiao';
  city: string;
  neighborhood: string;
  radiusKm: (typeof ALERT_RADII_KM)[number];
  categories: AlertCategory[];
  frequency: AlertFrequency;
  sound: AlertSound;
};

export const DEFAULT_ALERT_PREFERENCES: AlertPreferences = {
  regionMode: 'minha_localizacao',
  city: '',
  neighborhood: '',
  radiusKm: 10,
  categories: ['desaparecimentos', 'casos_acompanhados'],
  frequency: 'imediato',
  sound: 'padrao',
};

export type AlertPreferenceIssue = 'city_required' | 'no_category' | 'radius_invalid';

export function validateAlertPreferences(prefs: AlertPreferences): AlertPreferenceIssue[] {
  const issues: AlertPreferenceIssue[] = [];
  if (prefs.regionMode === 'regiao' && prefs.city.trim().length < 2) issues.push('city_required');
  if (prefs.categories.length === 0) issues.push('no_category');
  if (!(ALERT_RADII_KM as readonly number[]).includes(prefs.radiusKm)) issues.push('radius_invalid');
  return issues;
}

/** Itens que a pessoa escolheu receber. */
export const filterByPreferences = <T extends AlertItem>(items: readonly T[], prefs: AlertPreferences) =>
  items.filter((item) => prefs.categories.includes(ALERT_CATEGORY[item.type]));

/** Som de cada aviso. Urgente nunca fica totalmente mudo pelo app (no máximo vibra); o modo silencioso do aparelho vale sempre. */
export function soundFor(type: AlertType, prefs: AlertPreferences): AlertSound {
  if (isUrgent(type) && prefs.sound === 'silencioso') return 'vibrar';
  return prefs.sound;
}

/** No resumo diário, só o urgente chega na hora; o resto espera o resumo. */
export const deliversNow = (type: AlertType, prefs: AlertPreferences) => prefs.frequency === 'imediato' || isUrgent(type);

/** Limite de avisos imediatos por dia (proteção contra excesso). Urgente não entra no limite. */
export const DAILY_LIMIT = 8;
export const overDailyLimit = (type: AlertType, sentToday: number) => !isUrgent(type) && sentToday >= DAILY_LIMIT;
