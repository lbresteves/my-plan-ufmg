import { useEffect, useRef, useState } from 'react';
import type { IPlanEdge } from '../types/plan';

export interface IArrow extends IPlanEdge {
  d: string;
}

const toCurve = (from: DOMRect, to: DOMRect, origin: DOMRect) => {
  const isDown = to.top >= from.bottom;
  const startX = from.left + from.width / 2 - origin.left;
  const startY = (isDown ? from.bottom : from.top) - origin.top;
  const endX = to.left + to.width / 2 - origin.left;
  const endY = (isDown ? to.top : to.bottom) - origin.top;
  const bend = (endY - startY) / 2 || 40;
  return `M${startX},${startY} C${startX},${startY + bend} ${endX},${endY - bend} ${endX},${endY}`;
};

/** Measures the cards on the screen to draw the arrows between them. */
export const useArrows = (edges: IPlanEdge[]) => {
  const containerRef = useRef<HTMLElement>(null);
  const [arrows, setArrows] = useState<IArrow[]>([]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const measure = () => {
      const origin = container.getBoundingClientRect();
      const boxes = new Map(
        [...container.querySelectorAll<HTMLElement>('[data-card-key]')].map((card) => [
          card.dataset.cardKey,
          card.getBoundingClientRect(),
        ]),
      );
      setArrows(
        edges.flatMap((edge) => {
          const from = boxes.get(edge.from);
          const to = boxes.get(edge.to);
          return from && to ? [{ ...edge, d: toCurve(from, to, origin) }] : [];
        }),
      );
    };

    // Runs once right after observing, and again when the page changes size or the font loads
    const observer = new ResizeObserver(measure);
    observer.observe(container);
    return () => observer.disconnect();
  }, [edges]);

  return { containerRef, arrows };
};
