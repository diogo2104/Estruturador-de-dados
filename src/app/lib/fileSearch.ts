/** Search the demo file names without case or accent sensitivity. */
function normalize(value: string): string {
  return value.normalize('NFD').replace(/\p{M}/gu, '').toLocaleLowerCase('pt-BR');
}

export function filterFiles<T extends { name: string }>(files: readonly T[], query: string): T[] {
  const needle = normalize(query.trim());
  return files.filter(file => normalize(file.name).includes(needle));
}
