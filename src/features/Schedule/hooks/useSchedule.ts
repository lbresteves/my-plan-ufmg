import { useMemo, useState } from 'react';
import { getUpcomingSemester, isOpen, useCourseData, useCourseStore, type IOffering } from '@features/Course';
import { withOffering } from '../utils/timetable';

/** The sections chosen for a semester. Each semester keeps its own schedule. */
export const useSchedule = () => {
  const { offerings, records, schedules } = useCourseData();
  const update = useCourseStore((state) => state.update);
  const [draggedId, setDraggedId] = useState<string | null>(null);

  const semesters = useMemo(() => [...new Set(offerings.map((item) => item.semester))].sort(), [offerings]);
  const upcoming = getUpcomingSemester(records);
  const [picked, setSemester] = useState<string | null>(null);
  const semester = picked ?? (semesters.includes(upcoming) ? upcoming : semesters.at(-1)) ?? upcoming;

  const available = useMemo(() => offerings.filter((item) => item.semester === semester), [offerings, semester]);
  const chosen = useMemo(() => {
    const ids = schedules[semester] ?? [];
    return ids.flatMap((id) => available.find((item) => item.id === id) ?? []);
  }, [schedules, semester, available]);
  const planned = useMemo(
    () => new Set(records.filter((item) => item.semester === semester && isOpen(item)).map((item) => item.code)),
    [records, semester],
  );

  const save = (next: IOffering[]) =>
    update((data) => ({ schedules: { ...data.schedules, [semester]: next.map((item) => item.id) } }));

  const add = (offering: IOffering) => save(withOffering(chosen, offering));
  const remove = (offering: IOffering) => save(chosen.filter((item) => item.id !== offering.id));
  const toggle = (offering: IOffering) =>
    chosen.some((item) => item.id === offering.id) ? remove(offering) : add(offering);

  const dragged = available.find((item) => item.id === draggedId);
  const drop = () => {
    if (dragged) add(dragged);
    setDraggedId(null);
  };

  return {
    semester,
    semesters,
    setSemester,
    available,
    chosen,
    planned,
    add,
    remove,
    toggle,
    clear: () => save([]),
    dragged,
    startDrag: (offering: IOffering) => setDraggedId(offering.id),
    stopDrag: () => setDraggedId(null),
    drop,
  };
};
