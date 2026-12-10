/**
 * Iniciais para o avatar (ex.: "Maria Souza" → "MS"). Ignora o que vem entre parênteses e
 * símbolos, para nomes como "Maria (exemplo)" não virarem "M(".
 */
export function initialsOf(name: string | undefined | null): string {
  const clean = (name ?? '').replace(/\([^)]*\)/g, ' ');
  const letters = clean
    .split(/\s+/)
    .map((part) => part.match(/\p{L}/u)?.[0] ?? '')
    .filter(Boolean);
  if (letters.length === 0) return '?';
  const first = letters[0];
  const last = letters.length > 1 ? letters[letters.length - 1] : '';
  return `${first}${last}`.toUpperCase();
}
