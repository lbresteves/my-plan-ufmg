import type { IRecord, ISubject } from '../types/course';
import { useCourseStore } from './courseStore';

const { update } = useCourseStore.getState();

export const addRecord = (code: string, semester: string, status: IRecord['status'] = 'planned') =>
  update(({ records }) => ({
    records: [
      ...records,
      { id: crypto.randomUUID(), semester, code, status, grade: null, equivalentTo: null, note: '' },
    ],
  }));

export const updateRecord = (id: string, change: Partial<IRecord>) =>
  update(({ records }) => ({
    records: records.map((record) => (record.id === id ? { ...record, ...change } : record)),
  }));

/** Also moves to the end of the list, so the card lands at the end of its new row. */
export const moveRecord = (id: string, semester: string) =>
  update(({ records }) => {
    const moved = records.find((record) => record.id === id);
    if (!moved) return {};
    return { records: [...records.filter((record) => record.id !== id), { ...moved, semester }] };
  });

export const removeRecord = (id: string) =>
  update(({ records }) => ({ records: records.filter((record) => record.id !== id) }));

/** Creates or replaces a subject. */
export const saveSubject = (subject: ISubject) =>
  update(({ subjects }) => ({
    subjects: subjects.some((item) => item.code === subject.code)
      ? subjects.map((item) => (item.code === subject.code ? subject : item))
      : [...subjects, subject],
  }));

export const removeSubject = (code: string) =>
  update(({ subjects }) => ({ subjects: subjects.filter((subject) => subject.code !== code) }));
