import {
  courseSchema,
  groupSchema,
  idealSlotSchema,
  offeringSchema,
  recordSchema,
  subjectSchema,
  trailSchema,
  type IGroup,
  type IMeeting,
  type IOffering,
  type IRecord,
  type ISubject,
  type TKind,
  type TSectionKind,
  type TStatus,
} from '../types/course';
import { toCsv, type TCsvRow } from './csv';
import { normalizeSemester } from './normalizeSemester';

// The files are in Portuguese, to be edited in a spreadsheet; the code is in English

const KIND_BY_FILE: Record<string, TKind> = {
  obrigatoria: 'required',
  optativa: 'elective',
  'horas-extras': 'extra',
  humanidades: 'humanities',
};

const FILE_BY_STATUS: Record<TStatus, string> = {
  passed: 'aprovada',
  failed: 'reprovada',
  exempt: 'dispensada',
  withdrawn: 'trancada',
  ongoing: 'cursando',
  planned: 'planejada',
};

const FILE_BY_SECTION_KIND: Record<TSectionKind, string> = {
  theory: 'teorica',
  practice: 'pratica',
  mixed: 'teorico-pratica',
};

const RECORD_COLUMNS = ['semestre', 'codigo', 'situacao', 'nota', 'equivale_a', 'observacao'] as const;
const TEMPLATE_COLUMNS = [
  'codigo',
  'nome',
  'horas',
  'semestre',
  'situacao',
  'nota',
  'equivale_a',
  'observacao',
] as const;
const SUBJECT_COLUMNS = [
  'codigo',
  'nome',
  'horas',
  'grupo',
  'periodo_sugerido',
  'pre_requisitos',
  'extensao',
  'tipo',
  'repetivel',
] as const;

const invert = <K extends string>(map: Record<K, string>) =>
  Object.fromEntries(Object.entries(map).map(([key, value]) => [value, key])) as Record<string, K>;

const STATUS_BY_FILE = invert(FILE_BY_STATUS);
const SECTION_KIND_BY_FILE = invert(FILE_BY_SECTION_KIND);

const toNumber = (text = '') => (text === '' ? null : Number(text.replace(',', '.')));
const toList = (text = '') => text.split(/\s+/).filter(Boolean);
const toYesNo = (value: boolean) => (value ? 'sim' : 'nao');

export const toCourse = (json: string) => {
  const file = JSON.parse(json);
  return courseSchema.parse({
    name: file.nome,
    institution: file.instituicao,
    curriculum: file.curriculo,
    track: file.percurso,
    totalHours: file.horasTotais,
    standardSemesters: file.semestresPadrao,
    maxSemesters: file.semestresMaximo,
    minSemesterHours: file.horasPorSemestre.min,
    maxSemesterHours: file.horasPorSemestre.max,
    minExtensionHours: file.horasExtensaoMin,
    passingGrade: file.notaMinima,
    sharedLimits: file.gruposSomados.map((limit: { grupos: string[]; horas: number }) => ({
      groupIds: limit.grupos,
      hours: limit.horas,
    })),
  });
};

export const toGroup = (row: TCsvRow): IGroup =>
  groupSchema.parse({
    id: row.id,
    name: row.nome,
    kind: KIND_BY_FILE[row.tipo ?? ''],
    minHours: toNumber(row.horas_min),
    maxHours: toNumber(row.horas_max),
  });

const toPrerequisites = (text = '') => {
  if (text === '?') return null;
  return text === 'nenhum' ? [] : toList(text);
};

const fromPrerequisites = (codes: string[] | null) => {
  if (!codes) return '?';
  return codes.join(' ') || 'nenhum';
};

export const toSubject = (row: TCsvRow): ISubject =>
  subjectSchema.parse({
    code: row.codigo,
    name: row.nome,
    hours: toNumber(row.horas),
    groupId: row.grupo || null,
    suggestedPeriod: toNumber(row.periodo_sugerido),
    prerequisites: toPrerequisites(row.pre_requisitos),
    isExtension: row.extensao === 'sim',
    type: row.tipo || 'disciplina',
    isRepeatable: row.repetivel === 'sim',
  });

export const toRecord = (row: TCsvRow): IRecord =>
  recordSchema.parse({
    id: crypto.randomUUID(),
    semester: normalizeSemester(row.semestre ?? ''),
    code: row.codigo?.toUpperCase(),
    status: STATUS_BY_FILE[(row.situacao ?? '').toLowerCase()],
    grade: toNumber(row.nota),
    equivalentTo: row.equivale_a?.toUpperCase() || null,
    note: row.observacao ?? '',
  });

export const toIdealSlot = (row: TCsvRow) =>
  idealSlotSchema.parse({ period: toNumber(row.periodo), groupId: row.grupo, hours: toNumber(row.horas) });

const toMeeting = (text: string) => {
  const [, day, start, end] = /^(\S+) (\S+)-(\S+)$/.exec(text.trim()) ?? [];
  return { day, start, end } as IMeeting;
};

export const toOffering = (row: TCsvRow): IOffering =>
  offeringSchema.parse({
    // Built from the content, so importing the file again keeps the chosen sections
    id: [row.semestre, row.codigo, row.turma, row.tipo].join('|'),
    semester: row.semestre,
    code: row.codigo,
    section: row.turma,
    kind: SECTION_KIND_BY_FILE[row.tipo ?? ''],
    seats: toNumber(row.vagas),
    meetings: (row.horarios ?? '').split(',').filter(Boolean).map(toMeeting),
    courses: (row.cursos ?? '')
      .split(',')
      .map((course) => course.trim())
      .filter(Boolean),
    topic: row.assunto ?? '',
  });

export const toTrail = (row: TCsvRow) =>
  trailSchema.parse({ id: crypto.randomUUID(), name: row.nome, codes: toList(row.materias) });

export const recordsToCsv = (records: IRecord[]) =>
  toCsv(
    RECORD_COLUMNS,
    records.map((record) => ({
      semestre: record.semester,
      codigo: record.code,
      situacao: FILE_BY_STATUS[record.status],
      nota: record.grade?.toString() ?? '',
      equivale_a: record.equivalentTo ?? '',
      observacao: record.note,
    })),
  );

/** Every subject with the record columns empty: whoever fills it does not need to know the codes. */
export const toRecordsTemplate = (subjects: ISubject[]) =>
  toCsv(
    TEMPLATE_COLUMNS,
    [...subjects]
      .sort((a, b) => (a.suggestedPeriod ?? Infinity) - (b.suggestedPeriod ?? Infinity) || 0)
      .map((subject) => ({ codigo: subject.code, nome: subject.name, horas: String(subject.hours) })),
  );

/** A line of the template that was left as it came. */
export const isBlankRecord = (row: TCsvRow) => !row.semestre && !row.situacao && !row.nota;

export const subjectsToCsv = (subjects: ISubject[]) =>
  toCsv(
    SUBJECT_COLUMNS,
    subjects.map((subject) => ({
      codigo: subject.code,
      nome: subject.name,
      horas: String(subject.hours),
      grupo: subject.groupId ?? '',
      periodo_sugerido: subject.suggestedPeriod?.toString() ?? '',
      pre_requisitos: fromPrerequisites(subject.prerequisites),
      extensao: toYesNo(subject.isExtension),
      tipo: subject.type,
      repetivel: toYesNo(subject.isRepeatable),
    })),
  );
