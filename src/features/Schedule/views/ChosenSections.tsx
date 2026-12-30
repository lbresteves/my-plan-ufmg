import { X } from 'lucide-react';
import { addRecord, formatMeetings, useSubjectMap } from '@features/Course';
import { Button, Card, Chip, Typography, ViewContent } from '@shared/components';
import type { useSchedule } from '../hooks/useSchedule';

/** Everything chosen, including the sections with no time, which have no place in the panel. */
export const ChosenSections = ({ schedule }: { schedule: ReturnType<typeof useSchedule> }) => {
  const { chosen, planned, semester, remove, clear } = schedule;
  const subjects = useSubjectMap();
  if (!chosen.length) return null;

  return (
    <Card className="gap-3 p-4">
      <ViewContent flexRow centerY justify="between">
        <Typography variant="subtitle">Turmas escolhidas</Typography>
        <Button variant="ghost" size="sm" onClick={clear}>
          Limpar horário
        </Button>
      </ViewContent>
      <ViewContent as="ul" gap={2}>
        {chosen.map((offering) => (
          <ViewContent key={offering.id} as="li" flexRow centerY justify="between" gap={3}>
            <ViewContent gap={1}>
              <Typography variant="label">
                {offering.code} {offering.section} · {offering.topic || subjects.get(offering.code)?.name}
              </Typography>
              <Typography variant="caption" color="muted">
                {formatMeetings(offering)}
              </Typography>
            </ViewContent>
            <ViewContent flexRow centerY gap={2}>
              {planned.has(offering.code) ? (
                <Chip>No plano</Chip>
              ) : (
                <Button size="sm" variant="outline" onClick={() => addRecord(offering.code, semester)}>
                  Pôr no plano
                </Button>
              )}
              <Button
                variant="ghost"
                size="icon"
                aria-label={`Tirar ${offering.code} ${offering.section}`}
                onClick={() => remove(offering)}
              >
                <X />
              </Button>
            </ViewContent>
          </ViewContent>
        ))}
      </ViewContent>
    </Card>
  );
};
