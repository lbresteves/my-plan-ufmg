import type { IRecord, ISubject } from '../types/course';
import { isEarned } from './progress';
import { isOpen } from './semesters';

/** Codes ready before a semester starts: passed, exempt or planned in an earlier one. */
export const getCodesBefore = (records: IRecord[], semester: string) =>
  new Set(
    records
      .filter((record) => record.semester < semester && (isEarned(record) || isOpen(record)))
      .flatMap((record) => [record.code, record.equivalentTo ?? record.code]),
  );

export const getMissingPrerequisites = (subject: ISubject, records: IRecord[], semester: string) => {
  const ready = getCodesBefore(records, semester);
  return (subject.prerequisites ?? []).filter((code) => !ready.has(code));
};

const follow = (start: string, getNext: (code: string) => string[]) => {
  const found = new Set<string>();
  const pending = [...getNext(start)];
  while (pending.length) {
    const code = pending.pop()!;
    if (found.has(code)) continue;
    found.add(code);
    pending.push(...getNext(code));
  }
  return found;
};

export const getUnlocked = (code: string, subjects: Iterable<ISubject>) =>
  [...subjects].filter((subject) => subject.prerequisites?.includes(code));

/** The whole path of a subject: everything it needs and everything that needs it. */
export const getPath = (code: string, subjects: Map<string, ISubject>) => {
  const all = [...subjects.values()];
  return new Set([
    code,
    ...follow(code, (item) => subjects.get(item)?.prerequisites ?? []),
    ...follow(code, (item) => getUnlocked(item, all).map((subject) => subject.code)),
  ]);
};
