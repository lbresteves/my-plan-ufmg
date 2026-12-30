import { getSemesters, type ICourseData } from '@features/Course';

/** Every semester of the plan, plus one more so there is room to grow. */
export const toSemesterOptions = (data: ICourseData, extra: string) =>
  [...new Set([...getSemesters(data), extra])].sort().map((semester) => ({ value: semester, label: semester }));
