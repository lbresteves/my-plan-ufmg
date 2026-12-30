import { useMemo, type DragEvent } from 'react';
import { DAYS } from '@features/Course';
import { Typography, ViewContent } from '@shared/components';
import type { useSchedule } from '../hooks/useSchedule';
import { buildBlocks, getHourRange, withOffering } from '../utils/timetable';
import {
  DayColumn,
  DayGrid,
  DayHeaders,
  HourColumn,
  HourLabel,
  HourLine,
  PanelBody,
  PanelCard,
} from './styles/WeekPanel.styled';
import { WeekBlock } from './WeekBlock';

/** The week. A section lands on its own times wherever it is dropped. */
export const WeekPanel = ({ schedule }: { schedule: ReturnType<typeof useSchedule> }) => {
  const { available, chosen, dragged, drop, remove } = schedule;
  const hours = useMemo(() => getHourRange(available), [available]);
  const days = useMemo(
    () => buildBlocks(dragged ? withOffering(chosen, dragged) : chosen, dragged?.id),
    [chosen, dragged],
  );

  const marks = Array.from({ length: hours.last - hours.first }, (_, index) => ({
    label: `${hours.first + index}h`,
    top: `${(index / (hours.last - hours.first)) * 100}%`,
  }));

  const handleDrop = (event: DragEvent) => {
    event.preventDefault();
    drop();
  };

  return (
    <PanelCard
      data-week-panel
      isDropTarget={!!dragged}
      onDragOver={(event: DragEvent) => dragged && event.preventDefault()}
      onDrop={handleDrop}
    >
      <DayHeaders>
        {DAYS.map((day) => (
          <Typography key={day} variant="label">
            {day}
          </Typography>
        ))}
      </DayHeaders>
      <PanelBody flexRow>
        <HourColumn>
          {marks.map((mark) => (
            <HourLabel key={mark.label} style={{ top: mark.top }}>
              {mark.label}
            </HourLabel>
          ))}
        </HourColumn>
        <DayGrid>
          {marks.map((mark) => (
            <HourLine key={mark.label} style={{ top: mark.top }} />
          ))}
          {days.map(({ day, blocks }) => (
            <DayColumn key={day}>
              {blocks.map((block) => (
                <WeekBlock key={block.id} block={block} hours={hours} onRemove={() => remove(block.offering)} />
              ))}
            </DayColumn>
          ))}
        </DayGrid>
      </PanelBody>
      {!chosen.length && !dragged && (
        <ViewContent centerX>
          <Typography color="muted">Arraste uma turma para cá, ou clique nela.</Typography>
        </ViewContent>
      )}
    </PanelCard>
  );
};
