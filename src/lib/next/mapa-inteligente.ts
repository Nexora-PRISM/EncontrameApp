/**
 * Mapa inteligente (Encontra-me NEXT, demonstração). Regras puras e testadas.
 * Agrupamento por grade (sem biblioteca), filtro por situação e regiões com casos (só contagens).
 */

export type MapPoint = { id: string; latitude: number; longitude: number };
export type Cluster = { id: string; latitude: number; longitude: number; count: number; memberIds: string[] };

/** Tamanho da célula da grade em graus (~1,1 km por 0,01°). */
export const CLUSTER_CELL_DEG = 0.012;

/** Pontos na mesma célula viram um grupo (posição = média). Grupo de 1 continua sendo o ponto. */
export function clusterPoints(points: readonly MapPoint[], cellDeg = CLUSTER_CELL_DEG): Cluster[] {
  const cells = new Map<string, MapPoint[]>();
  for (const point of points) {
    if (!Number.isFinite(point.latitude) || !Number.isFinite(point.longitude)) continue;
    const key = `${Math.floor(point.latitude / cellDeg)}:${Math.floor(point.longitude / cellDeg)}`;
    const list = cells.get(key) ?? [];
    list.push(point);
    cells.set(key, list);
  }
  return [...cells.entries()].map(([key, list]) => ({
    id: list.length === 1 ? list[0].id : `grupo-${key}`,
    latitude: list.reduce((sum, p) => sum + p.latitude, 0) / list.length,
    longitude: list.reduce((sum, p) => sum + p.longitude, 0) / list.length,
    count: list.length,
    memberIds: list.map((p) => p.id),
  }));
}

export const MAP_STATUS_FILTERS = ['todos', 'procurando', 'alerta', 'encontrado'] as const;
export type MapStatusFilter = (typeof MAP_STATUS_FILTERS)[number];

/** Situação pelo texto do status que a API devolve. */
export function statusGroup(description: string | undefined): Exclude<MapStatusFilter, 'todos'> | 'outro' {
  const text = (description ?? '').toLowerCase();
  if (text.includes('alerta')) return 'alerta';
  if (text.includes('encontrad')) return 'encontrado';
  if (text.includes('procur')) return 'procurando';
  return 'outro';
}

export const matchesStatus = (filter: MapStatusFilter, description: string | undefined) =>
  filter === 'todos' || statusGroup(description) === filter;

export const MAP_LAYERS = ['padrao', 'satelite', 'relevo'] as const;
export type MapLayer = (typeof MAP_LAYERS)[number];

/** Regiões com casos ativos: só contagem por bairro/cidade, em ordem decrescente. */
export function regionCounts(items: readonly { neighborhood?: string; city?: string }[]): { region: string; count: number }[] {
  const counts = new Map<string, number>();
  for (const item of items) {
    const region = [item.neighborhood, item.city].filter((part) => part?.trim()).join(', ');
    if (!region) continue;
    counts.set(region, (counts.get(region) ?? 0) + 1);
  }
  return [...counts.entries()].map(([region, count]) => ({ region, count })).sort((a, b) => b.count - a.count || a.region.localeCompare(b.region));
}
