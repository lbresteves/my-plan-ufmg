import { useEffect } from 'react';
import { useCourseStore } from '../store/courseStore';
import type { IPreferences } from '../types/course';

const CSS_VARIABLE: Record<keyof IPreferences['colors'], string> = {
  required: '--kind-required',
  elective: '--kind-elective',
  extra: '--kind-extra',
  humanities: '--kind-humanities',
  extracurricular: '--kind-extracurricular',
  high: '--tone-high',
  passed: '--tone-passed',
  failed: '--tone-failed',
  exempt: '--tone-exempt',
  planned: '--tone-planned',
};

/** Applies the chosen colors over the default tokens. */
export const useCourseColors = () => {
  const colors = useCourseStore((state) => state.data.preferences.colors);

  useEffect(() => {
    Object.entries(CSS_VARIABLE).forEach(([key, variable]) =>
      document.documentElement.style.setProperty(variable, colors[key as keyof typeof colors]),
    );
  }, [colors]);
};
