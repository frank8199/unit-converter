export interface FavoriteEntry {
  slug: string;
  catId: string;
  fromLabel: string;
  toLabel: string;
  fromSymbol: string;
  toSymbol: string;
}

const STORAGE_KEY = "fav-conversions";
const MAX = 10;

export function getAll(): FavoriteEntry[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function isFavorited(slug: string): boolean {
  return getAll().some((f) => f.slug === slug);
}

export function toggle(entry: FavoriteEntry): boolean {
  const list = getAll();
  const idx = list.findIndex((f) => f.slug === entry.slug);
  if (idx >= 0) {
    list.splice(idx, 1);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
    return false; // removed
  }
  if (list.length >= MAX) list.pop();
  list.unshift(entry);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
  return true; // added
}
