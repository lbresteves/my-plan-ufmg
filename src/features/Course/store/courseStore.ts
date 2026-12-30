import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { ICourseData } from '../types/course';
import { loadSeed } from '../utils/seed';

const STORAGE_KEY = 'my-plan';
const HISTORY_LIMIT = 50;

type TChange = Partial<ICourseData> | ((data: ICourseData) => Partial<ICourseData>);

interface ICourseStore {
  data: ICourseData;
  /** Previous versions, for undo. Not saved in the browser. */
  history: ICourseData[];
  lastBackupAt: string | null;
  update: (change: TChange) => void;
  undo: () => void;
  markBackup: () => void;
}

export const useCourseStore = create<ICourseStore>()(
  persist(
    (set) => ({
      data: loadSeed(),
      history: [],
      lastBackupAt: null,
      update: (change) =>
        set(({ data, history }) => ({
          data: { ...data, ...(typeof change === 'function' ? change(data) : change) },
          history: [...history, data].slice(-HISTORY_LIMIT),
        })),
      undo: () => set(({ data, history }) => ({ data: history.at(-1) ?? data, history: history.slice(0, -1) })),
      markBackup: () => set({ lastBackupAt: new Date().toISOString() }),
    }),
    { name: STORAGE_KEY, version: 1, partialize: ({ data, lastBackupAt }) => ({ data, lastBackupAt }) },
  ),
);
