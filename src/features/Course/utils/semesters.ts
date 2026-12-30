import type { ICourseData, IRecord } from '../types/course';

/** "2027/1" → "2027/2" → "2028/1". The format sorts right as text. */
export const nextSemester = (semester: string) => {
  const [year, half] = semester.split('/').map(Number) as [number, number];
  return half === 1 ? `${year}/2` : `${year + 1}/1`;
};

const semesterOf = (date: Date) => `${date.getFullYear()}/${date.getMonth() < 6 ? 1 : 2}`;

const lastOf = (semesters: string[]) => semesters.reduce((last, item) => (item > last ? item : last), '');

export const isOpen = (record: IRecord) => record.status === 'planned' || record.status === 'ongoing';

/** Last semester with every result in: from there back, the plan is history. */
export const getLastClosedSemester = (records: IRecord[]) => {
  const open = new Set(records.filter(isOpen).map((record) => record.semester));
  return lastOf(records.map((record) => record.semester).filter((semester) => !open.has(semester)));
};

/** The one to plan now: right after the last closed, or today's when there is no history. */
export const getUpcomingSemester = (records: IRecord[]) => {
  const lastClosed = getLastClosedSemester(records);
  return lastClosed ? nextSemester(lastClosed) : semesterOf(new Date());
};

/** Every semester from the first to the last one, including empty ones in between. */
export const getSemesters = ({ records, lastSemester }: Pick<ICourseData, 'records' | 'lastSemester'>) => {
  const used = records.map((record) => record.semester);
  const first = used.reduce((min, item) => (item < min ? item : min), used[0] ?? semesterOf(new Date()));
  const last = lastOf([...used, lastSemester ?? first]);

  const semesters = [first];
  while (semesters.at(-1)! < last) semesters.push(nextSemester(semesters.at(-1)!));
  return semesters;
};
