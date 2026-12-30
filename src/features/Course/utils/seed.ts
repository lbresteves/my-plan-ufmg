import type { ICourseData } from '../types/course';
import { DEFAULT_PREFERENCES } from './constants';
import { parseCsv, type TCsvRow } from './csv';
import { toCourse, toGroup, toIdealSlot, toOffering, toRecord, toSubject, toTrail } from './dataFiles';

// A glob does not fail when a file is missing: without dados/pessoal the plan just starts empty
const files = import.meta.glob<string>('/dados/**/*.{csv,json}', { query: '?raw', import: 'default', eager: true });

const readCsv = <T>(path: string, toItem: (row: TCsvRow) => T) => parseCsv(files[`/dados/${path}`] ?? '').map(toItem);

/** The data the app starts with, from the files in dados/. */
export const loadSeed = (): ICourseData => ({
  course: toCourse(files['/dados/curso/curso.json'] ?? '{}'),
  groups: readCsv('curso/grupos.csv', toGroup),
  subjects: [...readCsv('curso/materias.csv', toSubject), ...readCsv('pessoal/materias.csv', toSubject)],
  idealSlots: readCsv('curso/grade-ideal.csv', toIdealSlot),
  trails: readCsv('curso/trilhas.csv', toTrail),
  records: readCsv('pessoal/registros.csv', toRecord),
  offerings: readCsv('pessoal/ofertas.csv', toOffering),
  schedules: {},
  lastSemester: null,
  preferences: DEFAULT_PREFERENCES,
});
