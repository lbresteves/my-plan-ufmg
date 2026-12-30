import type { DragEvent } from 'react';
import { formatMeetings, SECTION_KIND_LABEL, useCourseData, type IOffering } from '@features/Course';
import { Typography } from '@shared/components';
import { toPressProps } from '@shared/utils';
import { SectionBox } from './styles/Catalog.styled';

interface ISectionCardProps {
  offering: IOffering;
  isChosen: boolean;
  /** Clashes with something already in the schedule */
  isConflict: boolean;
  onToggle: () => void;
  onDragStart: () => void;
  onDragEnd: () => void;
}

export const SectionCard = ({
  offering,
  isChosen,
  isConflict,
  onToggle,
  onDragStart,
  onDragEnd,
}: ISectionCardProps) => {
  const { course } = useCourseData();
  const { section, kind, seats, topic, courses } = offering;
  const isForOtherCourse = !courses.includes(course.name);

  const handleDragStart = (event: DragEvent) => {
    event.dataTransfer.setData('text/plain', offering.id);
    onDragStart();
  };

  return (
    <SectionBox
      gap={1}
      draggable
      aria-pressed={isChosen}
      data-section={offering.id}
      isChosen={isChosen}
      isConflict={isConflict && !isChosen}
      onDragStart={handleDragStart}
      onDragEnd={onDragEnd}
      {...toPressProps(onToggle)}
    >
      {topic && (
        <Typography variant="caption" color="inherit" className="font-semibold">
          {topic}
        </Typography>
      )}
      <Typography variant="label" color="inherit">
        {formatMeetings(offering)}
      </Typography>
      <Typography variant="caption" color="inherit">
        {section} · {SECTION_KIND_LABEL[kind]} · {seats} vagas
      </Typography>
      {isForOtherCourse && (
        <Typography variant="caption" color="inherit">
          Vagas para {courses.join(', ')}
        </Typography>
      )}
    </SectionBox>
  );
};
