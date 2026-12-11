/**
 * Camada comercial no mapa: separada dos casos e avistamentos, com marcador próprio e nunca por cima deles.
 * Não usa histórico de desaparecimentos nem avistamentos para escolher quem aparece.
 */

export type CommercialPlaceKind = 'comercial' | 'servico_util';

export type CommercialPlace = { id: string; kind: CommercialPlaceKind; latitude: number; longitude: number; sponsored: boolean };

/** Ponto que precisa continuar visível (pessoa desaparecida, avistamento, aviso de segurança). */
export type ProtectedPoint = { latitude: number; longitude: number };

export const MAP_LAYER_RULES = {
  /** Lugar comercial a menos disto de um ponto protegido some do mapa (para não esconder nada importante). */
  minDistanceMeters: 60,
  /** No máximo isto de lugares patrocinados por tela. */
  maxSponsoredPerView: 6,
  /** Serviços úteis (ex.: delegacia, conselho tutelar, UBS) nunca são cobrados e não contam no limite. */
} as const;

const EARTH = 6371000;
export function distanceMeters(a: ProtectedPoint, b: ProtectedPoint): number {
  const rad = Math.PI / 180;
  const dLat = (b.latitude - a.latitude) * rad;
  const dLng = (b.longitude - a.longitude) * rad;
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(a.latitude * rad) * Math.cos(b.latitude * rad) * Math.sin(dLng / 2) ** 2;
  return 2 * EARTH * Math.asin(Math.sqrt(h));
}

/** Lugares que podem aparecer: longe dos pontos protegidos e com no máximo N patrocinados. */
export function visibleCommercialPlaces(places: CommercialPlace[], protectedPoints: ProtectedPoint[]): CommercialPlace[] {
  let sponsored = 0;
  return places.filter((place) => {
    if (protectedPoints.some((point) => distanceMeters(point, place) < MAP_LAYER_RULES.minDistanceMeters)) return false;
    if (place.kind === 'comercial' && place.sponsored) {
      if (sponsored >= MAP_LAYER_RULES.maxSponsoredPerView) return false;
      sponsored += 1;
    }
    return true;
  });
}

/** Ordem de desenho: comercial embaixo, serviços úteis no meio; casos e avistamentos sempre por cima. */
export const MAP_Z_ORDER = { comercial: 1, servico_util: 2, aviso_seguranca: 5, avistamento: 8, pessoa: 10 } as const;
