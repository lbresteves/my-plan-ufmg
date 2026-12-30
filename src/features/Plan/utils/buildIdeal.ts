import { getProgress, isEarned, type IIdealSlot, type ISubject } from '@features/Course';
import type { IPlanCard, IPlanEdge, IPlanRow } from '../types/plan';
import type { IPlanSource } from './buildPlan';
import { formatPercent } from '@shared/utils';

/** Subjects with a suggested period, except in groups whose hours are already in the slots. */
const getIdealSubjects = ({ data }: IPlanSource) => {
  const slotGroups = new Set(data.idealSlots.map((slot) => slot.groupId));
  return data.subjects.filter((subject) => subject.suggestedPeriod && !slotGroups.has(subject.groupId ?? ''));
};

const toSubjectCard = (subject: ISubject, { data, groupOf }: IPlanSource): IPlanCard => {
  const record = data.records.find((item) => item.code === subject.code && isEarned(item));
  return {
    key: subject.code,
    code: subject.code,
    name: subject.name,
    hours: subject.hours,
    kind: groupOf(subject).kind,
    groupName: null,
    // Only done or not done matters here: grades and exemptions are in the other tab
    tone: record ? 'passed' : 'planned',
    result: record ? `Feita em ${record.semester}` : null,
    warnings: [],
    editableRecordId: null,
  };
};

const toSlotCard = (slot: IIdealSlot, index: number, { data }: IPlanSource): IPlanCard => {
  const group = data.groups.find((item) => item.id === slot.groupId);
  return {
    key: `slot-${slot.period}-${index}`,
    code: null,
    name: group?.name ?? slot.groupId,
    hours: slot.hours,
    kind: group?.kind ?? 'extracurricular',
    groupName: 'À sua escolha',
    tone: 'planned',
    result: null,
    warnings: [],
    editableRecordId: null,
  };
};

export const buildIdealRows = (source: IPlanSource): IPlanRow[] => {
  const { data } = source;
  const subjects = getIdealSubjects(source);
  const lastPeriod = Math.max(
    0,
    ...subjects.map((subject) => subject.suggestedPeriod ?? 0),
    ...data.idealSlots.map((slot) => slot.period),
  );

  return Array.from({ length: lastPeriod }, (_, index) => {
    const period = index + 1;
    const inPeriod = subjects.filter((subject) => subject.suggestedPeriod === period);
    const slots = data.idealSlots.filter((slot) => slot.period === period);
    const { percent } = getProgress(
      [
        ...subjects.filter((subject) => (subject.suggestedPeriod ?? 0) <= period),
        ...data.idealSlots.filter((slot) => slot.period <= period),
      ],
      data,
    );

    return {
      key: String(period),
      title: `${period}º`,
      subtitle: 'semestre',
      badge: null,
      cards: [
        ...inPeriod.map((subject) => toSubjectCard(subject, source)),
        ...slots.map((slot, slotIndex) => toSlotCard(slot, slotIndex, source)),
      ],
      hours: [...inPeriod, ...slots].reduce((sum, item) => sum + item.hours, 0),
      average: null,
      progressText: `Aqui você teria ${formatPercent(percent)} do curso integralizado`,
      warnings: [],
      canAdd: false,
    };
  });
};

export const buildIdealEdges = (source: IPlanSource): IPlanEdge[] => {
  const subjects = getIdealSubjects(source);
  const codes = new Set(subjects.map((subject) => subject.code));
  return subjects.flatMap((subject) =>
    (subject.prerequisites ?? [])
      .filter((code) => codes.has(code))
      .map((code) => ({
        id: `${code}-${subject.code}`,
        from: code,
        to: subject.code,
        fromCode: code,
        toCode: subject.code,
        isBroken: false,
      })),
  );
};
