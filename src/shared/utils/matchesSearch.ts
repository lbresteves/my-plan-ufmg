const normalize = (text: string) =>
  text
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .toLowerCase();

/** Every typed word must appear, in any order and without caring about accents. */
export const matchesSearch = (search: string, ...fields: string[]) => {
  const text = normalize(fields.join(' '));
  return normalize(search)
    .split(/\s+/)
    .every((word) => text.includes(word));
};
