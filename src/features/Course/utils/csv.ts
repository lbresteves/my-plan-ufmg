const SEPARATOR = ';';
const BOM = '\uFEFF';

export type TCsvRow = Record<string, string>;

const toCells = (text: string, separator: string) => {
  const rows: string[][] = [[]];
  let cell = '';
  let isQuoted = false;

  const endCell = () => {
    rows.at(-1)?.push(cell.trim());
    cell = '';
  };

  for (let index = 0; index < text.length; index += 1) {
    const char = text[index]!;
    if (isQuoted) {
      if (char !== '"') cell += char;
      else if (text[index + 1] === '"') {
        cell += '"';
        index += 1;
      } else isQuoted = false;
    } else if (char === '"') isQuoted = true;
    else if (char === separator) endCell();
    else if (char === '\n') {
      endCell();
      rows.push([]);
    } else if (char !== '\r') cell += char;
  }
  endCell();

  return rows.filter((row) => row.some(Boolean));
};

/** Reads a spreadsheet CSV, first line with the column names. Google Sheets saves with `,` instead of `;`. */
export const parseCsv = (text: string): TCsvRow[] => {
  const content = text.replace(BOM, '');
  const firstLine = content.split('\n', 1)[0] ?? '';
  const [header = [], ...rows] = toCells(content, firstLine.includes(SEPARATOR) ? SEPARATOR : ',');
  return rows.map((row) => Object.fromEntries(header.map((column, index) => [column, row[index] ?? ''])));
};

const toCell = (value: string) => (/[;"\n]/.test(value) ? `"${value.replaceAll('"', '""')}"` : value);

/** The BOM makes Excel read the accents right. */
export const toCsv = (columns: readonly string[], rows: TCsvRow[]) =>
  BOM +
  [columns, ...rows.map((row) => columns.map((column) => row[column] ?? ''))]
    .map((row) => row.map(toCell).join(SEPARATOR))
    .join('\r\n');
