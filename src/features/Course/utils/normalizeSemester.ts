const MONTHS: Record<string, string> = { jan: '1', fev: '2', feb: '2' };

/**
 * Excel reads "2023/1" as a date and saves "jan/23" or "01/01/2023".
 * Brings those back, and also accepts "2023.1" and "2023-1".
 */
export const normalizeSemester = (text: string) => {
  const value = text.trim().toLowerCase();

  const typed = /^(\d{4})[/.-]0?([12])$/.exec(value);
  if (typed) return `${typed[1]}/${typed[2]}`;

  const month = /^(jan|fev|feb)\.?[/-](?:20)?(\d{2})$/.exec(value);
  if (month) return `20${month[2]}/${MONTHS[month[1]!]}`;

  // The day is always 1, so the other number is the semester, in either date order
  const date = /^0?([12])\/0?([12])\/(\d{4})$/.exec(value);
  if (date && (date[1] === '1' || date[2] === '1')) return `${date[3]}/${Math.max(Number(date[1]), Number(date[2]))}`;

  return value;
};
