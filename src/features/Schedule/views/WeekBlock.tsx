import { X } from 'lucide-react';
import { KindStripe, useSubjectGroup, useSubjectMap } from '@features/Course';
import { Typography } from '@shared/components';
import type { IBlock } from '../types/schedule';
import { toMinutes } from '../utils/timetable';
import { BlockBox, BlockRemove } from './styles/WeekPanel.styled';

interface IWeekBlockProps {
  block: IBlock;
  hours: { first: number; last: number };
  onRemove: () => void;
}

const toPosition = ({ meeting, lane, laneCount }: IBlock, { first, last }: IWeekBlockProps['hours']) => {
  const total = (last - first) * 60;
  const start = toMinutes(meeting.start);
  return {
    top: `${((start - first * 60) / total) * 100}%`,
    height: `${((toMinutes(meeting.end) - start) / total) * 100}%`,
    left: `${(lane / laneCount) * 100}%`,
    width: `${100 / laneCount}%`,
  };
};

export const WeekBlock = ({ block, hours, onRemove }: IWeekBlockProps) => {
  const subject = useSubjectMap().get(block.offering.code);
  const { kind } = useSubjectGroup()(subject);
  const { offering, meeting, isConflict, isPreview } = block;
  const name = offering.topic || (subject?.name ?? offering.code);

  return (
    <BlockBox
      title={`${offering.code} ${offering.section}: ${name}`}
      data-block={offering.id}
      data-conflict={isConflict}
      isConflict={isConflict}
      isPreview={isPreview}
      style={toPosition(block, hours)}
    >
      <KindStripe kind={kind} />
      <Typography variant="caption" color="inherit" className="font-semibold">
        {offering.code} {offering.section}
      </Typography>
      <Typography variant="caption" color="inherit" className="line-clamp-2 leading-tight">
        {name}
      </Typography>
      <Typography variant="caption" color="inherit">
        {meeting.start}–{meeting.end}
      </Typography>
      {!isPreview && (
        <BlockRemove flexRow centerX centerY aria-label={`Tirar ${offering.code} do horário`} onPress={onRemove}>
          <X />
        </BlockRemove>
      )}
    </BlockBox>
  );
};
