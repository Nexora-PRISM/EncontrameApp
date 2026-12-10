import type { SafetyNote } from '@/services/safety-notes/safety-notes.types';

/**
 * Regras puras dos avisos de segurança (sem React, sem textos): o que pode aparecer no mapa,
 * como cada aviso é classificado e quando um aviso novo repete um que já existe.
 * Testadas em `tests/safety-note-rules.test.mjs`.
 */

/** Diferença de "não está mais assim" sobre as confirmações que tira o aviso do mapa. */
export const SAFETY_NOTE_HIDE_MARGIN = 3;
/** Confirmações de outras pessoas a partir das quais o aviso aparece como confirmado. */
export const SAFETY_NOTE_CONFIRMED_MIN = 2;
/** Aviso igual (mesmo tipo) a até esta distância é tratado como o mesmo lugar. */
export const SAFETY_NOTE_DUPLICATE_METERS = 60;

/**
 * Como o aviso deve ser apresentado. Todo aviso é um relato da comunidade, nunca ocorrência oficial:
 * - `unconfirmed`: relato enviado e ainda não confirmado por outras pessoas;
 * - `confirmed`: confirmado por pelo menos 2 pessoas e mais confirmações que contestações;
 * - `disputed`: há contestações ("não está mais assim") em número igual ou maior.
 */
export type SafetyNoteVerification = 'unconfirmed' | 'confirmed' | 'disputed';

type Counts = Pick<SafetyNote, 'confirmations' | 'outdatedReports'>;

export function safetyNoteVerification(note: Counts): SafetyNoteVerification {
  const confirmations = Math.max(0, note.confirmations || 0);
  const outdated = Math.max(0, note.outdatedReports || 0);
  if (outdated > 0 && outdated >= confirmations) return 'disputed';
  if (confirmations >= SAFETY_NOTE_CONFIRMED_MIN && confirmations > outdated) return 'confirmed';
  return 'unconfirmed';
}

/** Derrubado pela comunidade: contestações passam as confirmações pela margem. */
export function isSafetyNoteHiddenByVotes(note: Counts): boolean {
  return (note.outdatedReports || 0) >= (note.confirmations || 0) + SAFETY_NOTE_HIDE_MARGIN;
}

/** Coordenada utilizável no mapa (sem NaN, dentro do globo e diferente de 0,0). */
export function isValidCoordinate(latitude: number, longitude: number): boolean {
  if (!Number.isFinite(latitude) || !Number.isFinite(longitude)) return false;
  if (Math.abs(latitude) > 90 || Math.abs(longitude) > 180) return false;
  return !(Math.abs(latitude) < 1e-6 && Math.abs(longitude) < 1e-6);
}

export function isSafetyNoteExpired(note: Pick<SafetyNote, 'expiresAt'>, now: number): boolean {
  const expires = Date.parse(note.expiresAt);
  return Number.isFinite(expires) && expires <= now;
}

/** Distância em metros entre dois pontos (Haversine). */
export function distanceMeters(
  a: { latitude: number; longitude: number },
  b: { latitude: number; longitude: number },
): number {
  const R = 6_371_000;
  const toRad = (value: number) => (value * Math.PI) / 180;
  const dLat = toRad(b.latitude - a.latitude);
  const dLng = toRad(b.longitude - a.longitude);
  const h =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(a.latitude)) * Math.cos(toRad(b.latitude)) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.asin(Math.min(1, Math.sqrt(h)));
}

/**
 * Limpa a lista antes de ir para o mapa: tira coordenadas inválidas, avisos vencidos ou derrubados,
 * repetidos pelo mesmo id e avisos iguais no mesmo lugar (fica o mais confirmado). Assim um mesmo
 * relato não aparece duas vezes e nada "pinta" uma região inteira.
 */
export function sanitizeSafetyNotes<T extends SafetyNote>(notes: readonly T[], now = Date.now()): T[] {
  const byId = new Map<string, T>();
  for (const note of notes) {
    if (!note || !note.id) continue;
    if (!isValidCoordinate(note.latitude, note.longitude)) continue;
    if (isSafetyNoteExpired(note, now) || isSafetyNoteHiddenByVotes(note)) continue;
    const existing = byId.get(note.id);
    if (!existing || score(note) > score(existing)) byId.set(note.id, note);
  }

  const kept: T[] = [];
  const ordered = [...byId.values()].sort((a, b) => score(b) - score(a));
  for (const note of ordered) {
    const twin = kept.find(
      (other) =>
        other.category === note.category &&
        other.period === note.period &&
        distanceMeters(other, note) <= SAFETY_NOTE_DUPLICATE_METERS,
    );
    if (!twin) kept.push(note);
  }
  return kept;
}

function score(note: SafetyNote): number {
  return (note.confirmations || 0) - (note.outdatedReports || 0);
}

/** Aviso do mesmo tipo a até 60 m: em vez de publicar outro, a pessoa confirma o que já existe. */
export function findDuplicateSafetyNote<T extends SafetyNote>(
  notes: readonly T[],
  candidate: Pick<SafetyNote, 'category' | 'latitude' | 'longitude'>,
): T | null {
  if (!isValidCoordinate(candidate.latitude, candidate.longitude)) return null;
  let best: { note: T; distance: number } | null = null;
  for (const note of notes) {
    if (note.category !== candidate.category) continue;
    const distance = distanceMeters(note, candidate);
    if (distance <= SAFETY_NOTE_DUPLICATE_METERS && (!best || distance < best.distance)) {
      best = { note, distance };
    }
  }
  return best?.note ?? null;
}

/**
 * Centro usado para buscar avisos ao mover o mapa: arredondado (~1 km) para não refazer a busca
 * a cada arrasto pequeno.
 */
export function snapSearchCenter(center: { latitude: number; longitude: number }) {
  return {
    latitude: Math.round(center.latitude * 100) / 100,
    longitude: Math.round(center.longitude * 100) / 100,
  };
}
