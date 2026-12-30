import { useState, type DragEvent } from 'react';
import { getLastClosedSemester, moveRecord } from '@features/Course';
import { getMoveProblem } from '../utils/buildPlan';
import { usePlanSource } from './usePlan';

export type TDropState = 'idle' | 'allowed' | 'problem' | 'locked';

/** Dragging a planned card between semesters. A broken prerequisite warns but does not block. */
export const useDragRecord = () => {
  const source = usePlanSource();
  const [draggedId, setDraggedId] = useState<string | null>(null);
  const [overSemester, setOverSemester] = useState<string | null>(null);

  const dragged = source.data.records.find((record) => record.id === draggedId);
  const lastClosed = getLastClosedSemester(source.data.records);

  const stop = () => {
    setDraggedId(null);
    setOverSemester(null);
  };

  const getDrop = (semester: string): { state: TDropState; problem: string | null } => {
    if (!dragged) return { state: 'idle', problem: null };
    if (semester <= lastClosed) return { state: 'locked', problem: null };
    const problem = getMoveProblem(dragged, semester, source);
    return { state: problem ? 'problem' : 'allowed', problem };
  };

  const getCardProps = (recordId: string | null) => ({
    draggable: !!recordId,
    onDragStart: (event: DragEvent) => {
      event.dataTransfer.setData('text/plain', recordId ?? '');
      event.dataTransfer.effectAllowed = 'move';
      setDraggedId(recordId);
    },
    onDragEnd: stop,
  });

  const getRowProps = (semester: string) => ({
    onDragOver: (event: DragEvent) => {
      if (!dragged || semester <= lastClosed) return;
      event.preventDefault();
      setOverSemester(semester);
    },
    onDrop: (event: DragEvent) => {
      event.preventDefault();
      if (dragged && semester > lastClosed && semester !== dragged.semester) moveRecord(dragged.id, semester);
      stop();
    },
  });

  return { overSemester, getDrop, getCardProps, getRowProps };
};

export type TCardDragProps = ReturnType<ReturnType<typeof useDragRecord>['getCardProps']>;
