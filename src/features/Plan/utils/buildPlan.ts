import {
  getAverage,
  getLastClosedSemester,
  getMissingPrerequisites,
  getRecordsProgress,
  getSemesters,
  isEarned,
  isOpen,
  nextSemester,
  STATUS_LABEL,
  toCountedSubjects,
  type ICourse,
  type ICourseData,
  type IGroup,
  type IRecord,
  type ISubject,
  type TKind,
} from '@features/Course';
import type { IPlanCard, IPlanEdge, IPlanRow } from '../types/plan';
import { formatPercent } from '@shared/utils';
import { toneOf } from './toneOf';

export interface IPlanSource {
  data: ICourseData;
  subjects: Map<string, ISubject>;
  groupOf: (subject: ISubject | undefined) => { group: IGroup | undefined; kind: TKind | 'extracurricular' };
}

/** The older subject that gave this exemption: both show as one card. */
export const findOrigin = (record: IRecord, records: IRecord[]) =>
  record.status === 'exempt' ? records.find((item) => item.equivalentTo === record.code) : undefined;

const getCardWarnings = (record: IRecord, { data, subjects }: IPlanSource) => {
  const subject = subjects.get(record.code);
  if (!isOpen(record) || !subject) return [];

  const missing = getMissingPrerequisites(subject, data.records, record.semester);
  const isRepeated = data.records.some(
    (item) => item.id !== record.id && item.code === record.code && (isEarned(item) || isOpen(item)),
  );
  const semesterOfferings = data.offerings.filter((offering) => offering.semester === record.semester);
  const isOffered = semesterOfferings.some((offering) => offering.code === record.code);

  return [
    missing.length > 0 && `Falta antes: ${missing.join(', ')}`,
    subject.prerequisites === null && 'Pré-requisitos desconhecidos: confira no SIGA',
    isRepeated && !subject.isRepeatable && 'Já está no plano ou foi concluída',
    semesterOfferings.length > 0 &&
      !isOffered &&
      subject.type === 'disciplina' &&
      `Sem turma na lista de ofertas de ${record.semester}`,
  ].filter((warning) => warning !== false);
};

const toCard = (record: IRecord, source: IPlanSource): IPlanCard => {
  const { data, subjects, groupOf } = source;
  const subject = subjects.get(record.code);
  const { group, kind } = groupOf(subject);
  const grade = record.grade ?? findOrigin(record, data.records)?.grade ?? null;

  return {
    key: record.id,
    code: record.code,
    name: subject?.name ?? record.code,
    hours: subject?.hours ?? 0,
    kind,
    groupName: kind === 'required' ? null : (group?.name ?? 'Extracurricular'),
    tone: toneOf(record, grade, data.preferences),
    result: grade?.toString() ?? (record.status === 'planned' ? null : STATUS_LABEL[record.status]),
    warnings: getCardWarnings(record, source),
    editableRecordId: isOpen(record) ? record.id : null,
  };
};

const getHoursWarnings = (hours: number, { minSemesterHours, maxSemesterHours }: ICourse) => {
  if (hours > maxSemesterHours) return [`${hours} h passa do limite de ${maxSemesterHours} h`];
  if (hours > 0 && hours < minSemesterHours) return [`${hours} h está abaixo do mínimo de ${minSemesterHours} h`];
  return [];
};

export const buildPlanRows = (source: IPlanSource): IPlanRow[] => {
  const { data, subjects } = source;
  const lastClosed = getLastClosedSemester(data.records);
  const shown = data.records.filter(
    (record) =>
      !record.equivalentTo ||
      !data.records.some((item) => item.status === 'exempt' && item.code === record.equivalentTo),
  );

  return getSemesters(data).map((semester, index) => {
    const inSemester = data.records.filter((record) => record.semester === semester);
    const isPast = semester <= lastClosed;
    const { percent } = getRecordsProgress(data, subjects, { until: semester, hasPlanned: true });
    const hours = toCountedSubjects(
      inSemester.filter((record) => record.status !== 'exempt' && record.status !== 'withdrawn'),
      subjects,
    ).reduce((sum, subject) => sum + subject.hours, 0);

    return {
      key: semester,
      title: semester,
      subtitle: `${index + 1}º semestre`,
      badge: lastClosed && semester === nextSemester(lastClosed) ? 'próximo' : null,
      cards: shown.filter((record) => record.semester === semester).map((record) => toCard(record, source)),
      hours,
      average: getAverage(inSemester, subjects),
      progressText: isPast
        ? `Aqui você tinha ${formatPercent(percent)} do curso integralizado`
        : `Aqui você vai ter ${formatPercent(percent)} do curso integralizado`,
      warnings: isPast ? [] : getHoursWarnings(hours, data.course),
      canAdd: !isPast,
    };
  });
};

/** Arrows from each prerequisite to the last attempt at the subject that needs it. */
export const buildPlanEdges = ({ data, subjects }: IPlanSource): IPlanEdge[] => {
  const latest = new Map<string, IRecord>();
  data.records.forEach((record) => {
    const current = latest.get(record.code);
    if (!current || record.semester >= current.semester) latest.set(record.code, record);
  });

  return [...latest.values()].flatMap((record) =>
    (subjects.get(record.code)?.prerequisites ?? []).flatMap((code) => {
      const source = latest.get(code);
      if (!source) return [];
      return {
        id: `${source.id}-${record.id}`,
        from: source.id,
        to: record.id,
        fromCode: code,
        toCode: record.code,
        isBroken: isOpen(record) && source.semester >= record.semester,
      };
    }),
  );
};

/** What breaks if the record goes to this semester: its own prerequisites or who depends on it. */
export const getMoveProblem = (record: IRecord, semester: string, { data, subjects }: IPlanSource) => {
  const subject = subjects.get(record.code);
  if (!subject) return null;

  const moved = data.records.map((item) => (item.id === record.id ? { ...item, semester } : item));
  const missing = getMissingPrerequisites(subject, moved, semester);
  if (missing.length) return `Falta antes: ${missing.join(', ')}`;

  const broken = moved.filter(
    (item) =>
      isOpen(item) &&
      item.semester <= semester &&
      subjects.get(item.code)?.prerequisites?.includes(record.code) &&
      getMissingPrerequisites(subjects.get(item.code)!, moved, item.semester).includes(record.code),
  );
  return broken.length ? `Precisam dela antes: ${broken.map((item) => item.code).join(', ')}` : null;
};
