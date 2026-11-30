export function matchesQuery(text: string, query: string) {
  if (!query.trim()) return true;
  return text.toLowerCase().includes(query.trim().toLowerCase());
}

/** Mengelompokkan pengurus per bidang dengan urutan kemunculan dari panel admin. */
export function groupByDivision<T extends { division: string }>(members: T[]) {
  const groups = new Map<string, T[]>();
  for (const member of members) {
    groups.set(member.division, [...(groups.get(member.division) ?? []), member]);
  }
  return Array.from(groups, ([division, list]) => ({ division, members: list }));
}
