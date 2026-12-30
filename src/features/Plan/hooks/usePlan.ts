import { useMemo } from 'react';
import { useCourseData, useSubjectGroup, useSubjectMap } from '@features/Course';
import type { TPlanTab } from '../types/plan';
import { buildIdealEdges, buildIdealRows } from '../utils/buildIdeal';
import { buildPlanEdges, buildPlanRows, type IPlanSource } from '../utils/buildPlan';

export const usePlanSource = (): IPlanSource => {
  const data = useCourseData();
  const subjects = useSubjectMap();
  const groupOf = useSubjectGroup();
  return useMemo(() => ({ data, subjects, groupOf }), [data, subjects, groupOf]);
};

export const usePlan = (tab: TPlanTab) => {
  const source = usePlanSource();
  return useMemo(
    () =>
      tab === 'mine'
        ? { rows: buildPlanRows(source), edges: buildPlanEdges(source) }
        : { rows: buildIdealRows(source), edges: buildIdealEdges(source) },
    [tab, source],
  );
};
