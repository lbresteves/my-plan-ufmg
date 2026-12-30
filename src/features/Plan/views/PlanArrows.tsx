import type { IArrow } from '../hooks/useArrows';
import { ArrowCanvas, ArrowHead, ArrowPath } from './styles/PlanArrows.styled';

interface IPlanArrowsProps {
  arrows: IArrow[];
  /** Codes in the selected subject's path */
  path: Set<string> | null;
  areAlwaysVisible: boolean;
}

const HEADS = ['quiet', 'active', 'broken'] as const;

const lookOf = (arrow: IArrow, path: Set<string> | null) => {
  if (path && !(path.has(arrow.fromCode) && path.has(arrow.toCode))) return 'faded';
  if (arrow.isBroken) return 'broken';
  return path ? 'active' : 'quiet';
};

export const PlanArrows = ({ arrows, path, areAlwaysVisible }: IPlanArrowsProps) => (
  <ArrowCanvas aria-hidden>
    <defs>
      {HEADS.map((look) => (
        <marker
          key={look}
          id={`arrow-${look}`}
          viewBox="0 0 8 8"
          refX="7"
          refY="4"
          markerWidth="8"
          markerHeight="8"
          markerUnits="userSpaceOnUse"
          orient="auto"
        >
          <ArrowHead look={look} d="M0,0 L8,4 L0,8 Z" />
        </marker>
      ))}
    </defs>
    {arrows.map((arrow) => {
      const look = lookOf(arrow, path);
      const isHidden = !areAlwaysVisible && (look === 'quiet' || look === 'faded');
      if (isHidden) return null;
      return (
        <ArrowPath
          key={arrow.id}
          d={arrow.d}
          look={look}
          markerEnd={`url(#arrow-${look === 'faded' ? 'quiet' : look})`}
        />
      );
    })}
  </ArrowCanvas>
);
