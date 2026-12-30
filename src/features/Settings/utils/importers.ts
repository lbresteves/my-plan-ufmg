import {
  isBlankRecord,
  loadSeed,
  parseBackup,
  parseCsv,
  toOffering,
  toRecord,
  toSubject,
  type ICourseData,
  type TCsvRow,
} from '@features/Course';

export interface IImportPreview {
  title: string;
  description: string;
  change: Partial<ICourseData>;
}

export type TImporter = (text: string, current: ICourseData) => IImportPreview;

const readRows = <T>(
  text: string,
  requiredColumn: string,
  toItem: (row: TCsvRow) => T,
  isIgnored: (row: TCsvRow) => boolean = () => false,
) => {
  const rows = parseCsv(text);
  if (!rows.length || rows[0]?.[requiredColumn] === undefined) {
    throw new Error(`O arquivo está vazio ou não tem a coluna "${requiredColumn}".`);
  }
  return rows.flatMap((row, index) => {
    if (isIgnored(row)) return [];
    try {
      return [toItem(row)];
    } catch {
      // The header is line 1
      throw new Error(`A linha ${index + 2} tem um valor inválido (${Object.values(row).slice(0, 3).join('; ')}).`);
    }
  });
};

const describeData = ({ records, subjects, offerings }: ICourseData) =>
  `${records.length} registros, ${subjects.length} matérias e ${offerings.length} turmas`;

export const importBackup: TImporter = (text, current) => {
  let data: ICourseData;
  try {
    data = parseBackup(text);
  } catch {
    throw new Error('Este arquivo não é um backup do my-plan, ou está com erro.');
  }
  return {
    title: 'Trocar tudo pelo backup?',
    description: `O backup tem ${describeData(data)}. Hoje você tem ${describeData(current)}.`,
    change: data,
  };
};

export const importRecords: TImporter = (text, current) => {
  const records = readRows(text, 'situacao', toRecord, isBlankRecord);
  if (!records.length)
    throw new Error('Nenhuma linha preenchida: complete semestre e situação das matérias que você fez.');

  const known = new Set(current.subjects.map((subject) => subject.code));
  const unknown = [...new Set(records.map((record) => record.code))].filter((code) => !known.has(code));
  const warning = unknown.length ? ` Fora do catálogo, não contam horas: ${unknown.join(', ')}.` : '';
  return {
    title: 'Trocar seu histórico e plano?',
    description: `${records.length} registros do arquivo entram no lugar dos ${current.records.length} atuais.${warning}`,
    change: { records },
  };
};

export const importSubjects: TImporter = (text, current) => {
  const subjects = readRows(text, 'pre_requisitos', toSubject);
  return {
    title: 'Trocar o catálogo de matérias?',
    description: `${subjects.length} matérias do arquivo entram no lugar das ${current.subjects.length} atuais.`,
    change: { subjects },
  };
};

/** Replaces only the semesters in the file, keeping the others. */
export const importOfferings: TImporter = (text, current) => {
  const offerings = readRows(text, 'turma', toOffering);
  const semesters = [...new Set(offerings.map((item) => item.semester))];
  return {
    title: `Importar as turmas de ${semesters.join(', ')}?`,
    description: `São ${offerings.length} turmas. As de outros semestres continuam.`,
    change: {
      offerings: [...current.offerings.filter((item) => !semesters.includes(item.semester)), ...offerings],
    },
  };
};

export const previewSeed = (): IImportPreview => {
  const data = loadSeed();
  return {
    title: 'Voltar aos arquivos da pasta dados?',
    description: `Tudo que você mudou aqui é trocado pelo que está nos arquivos: ${describeData(data)}.`,
    change: data,
  };
};
