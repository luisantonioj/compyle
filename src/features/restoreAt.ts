/** Puts a deleted item back at its old index, unless it has already returned. */
export function restoreAt<T extends { id: string }>(items: T[], item: T, index: number): T[] {
  if (items.some((existing) => existing.id === item.id)) return items;
  const next = [...items];
  next.splice(index < 0 ? next.length : index, 0, item);
  return next;
}
