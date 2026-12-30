import { useEffect, useMemo, useState } from 'react';
import { getPath, useSubjectMap } from '@features/Course';
import type { IPlanCard } from '../types/plan';
import { KEEP_SELECTION } from '../utils/constants';

/** The clicked card stays selected, with its path, until a click outside the cards. */
export const useSelection = () => {
  const subjects = useSubjectMap();
  const [selected, setSelected] = useState<Pick<IPlanCard, 'key' | 'code'> | null>(null);

  useEffect(() => {
    const handlePointerDown = ({ target }: PointerEvent) => {
      if (target instanceof Element && !target.closest(KEEP_SELECTION)) setSelected(null);
    };
    document.addEventListener('pointerdown', handlePointerDown);
    return () => document.removeEventListener('pointerdown', handlePointerDown);
  }, []);

  const path = useMemo(() => (selected?.code ? getPath(selected.code, subjects) : null), [selected, subjects]);

  return { selected, path, select: setSelected, clear: () => setSelected(null) };
};
