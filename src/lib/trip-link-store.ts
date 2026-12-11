import { getLocalItem, setLocalItem } from '@/lib/local-store';
import { parseStoredTripLink, type StoredTripLink } from '@/lib/trip-rules';

/**
 * Link de acompanhamento do trajeto ativo, guardado só neste aparelho para poder reenviar o mesmo link
 * (o servidor guarda apenas o hash). Um por vez: um link novo substitui o anterior.
 */
const KEY = 'encontrame.trip.link';

export async function saveTripLink(link: StoredTripLink): Promise<void> {
  await setLocalItem(KEY, JSON.stringify(link));
}

/** O link deste trajeto, se foi criado neste aparelho. */
export async function getTripLink(tripId: string): Promise<StoredTripLink | null> {
  const stored = parseStoredTripLink(await getLocalItem(KEY));
  return stored && stored.tripId === tripId ? stored : null;
}

export async function clearTripLink(): Promise<void> {
  await setLocalItem(KEY, '');
}
