import { useCourseData, useSubjectMap } from '@features/Course';
import { Card, Chip, Typography, ViewContent } from '@shared/components';
import type { useSchedule } from '../hooks/useSchedule';
import { getSummary } from '../utils/getSummary';
import { getConflicts } from '../utils/timetable';

export const ScheduleSummary = ({ schedule }: { schedule: ReturnType<typeof useSchedule> }) => {
  const { course } = useCourseData();
  const subjects = useSubjectMap();
  const conflicts = getConflicts(schedule.chosen);
  const { hours, hoursWarning, pending, notOffered, otherKinds } = getSummary({ ...schedule, course, subjects });

  return (
    <Card className="gap-2 p-4">
      <ViewContent flexRow wrap centerY gap={3}>
        <Typography variant="subtitle">{hours} h no horário</Typography>
        <Typography variant="caption" color="muted">
          Limite: {course.minSemesterHours} a {course.maxSemesterHours} h
        </Typography>
        {hoursWarning && <Chip tone="warning">{hoursWarning}</Chip>}
        {conflicts.length === 0 && schedule.chosen.length > 0 && <Chip>Sem conflito</Chip>}
      </ViewContent>
      {conflicts.map((conflict) => (
        <Typography key={conflict.id} variant="label" as="p" color="destructive" role="alert">
          {conflict.text}
        </Typography>
      ))}
      {pending.length > 0 && <Typography>Falta escolher turma: {pending.join(', ')}</Typography>}
      {notOffered.length > 0 && (
        <Typography color="destructive">No plano, mas sem turma na lista: {notOffered.join(', ')}</Typography>
      )}
      {otherKinds.map((text) => (
        <Typography key={text} color="muted">
          {text}
        </Typography>
      ))}
    </Card>
  );
};
