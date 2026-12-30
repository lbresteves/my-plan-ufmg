import { Plus, Trash2 } from 'lucide-react';
import { useCourseData, useCourseStore, type IIdealSlot } from '@features/Course';
import { Button, Card, FormField, Select, Typography, ViewContent } from '@shared/components';
import { EditableNumber } from './EditableField';
import { SlotRow } from './styles/Settings.styled';

/** Hours of electives that the ideal plan reserves in each semester. */
export const IdealSlots = () => {
  const { groups, idealSlots } = useCourseData();
  const update = useCourseStore((state) => state.update);
  const groupOptions = groups.map((group) => ({ value: group.id, label: group.name }));

  const save = (index: number, change: Partial<IIdealSlot>) =>
    update({ idealSlots: idealSlots.map((slot, i) => (i === index ? { ...slot, ...change } : slot)) });
  const add = () => update({ idealSlots: [...idealSlots, { period: 1, groupId: groups[0]?.id ?? '', hours: 60 }] });

  return (
    <Card>
      <ViewContent gap={1}>
        <Typography variant="subtitle">Horas livres na grade ideal</Typography>
        <Typography color="muted">Quantas horas de cada grupo a grade reserva por semestre.</Typography>
      </ViewContent>
      <ViewContent as="ul" gap={3}>
        {idealSlots.map((slot, index) => (
          <SlotRow key={index} as="li">
            <EditableNumber label="Semestre" value={slot.period} onSave={(period) => save(index, { period })} />
            <FormField label="Grupo" htmlFor={`slot-${index}`}>
              <Select
                id={`slot-${index}`}
                options={groupOptions}
                value={slot.groupId}
                onValueChange={(groupId) => save(index, { groupId })}
              />
            </FormField>
            <EditableNumber label="Horas" value={slot.hours} onSave={(hours) => save(index, { hours })} />
            <Button
              variant="ghost"
              size="icon"
              aria-label="Apagar"
              onClick={() => update({ idealSlots: idealSlots.filter((_, i) => i !== index) })}
            >
              <Trash2 />
            </Button>
          </SlotRow>
        ))}
      </ViewContent>
      <Button variant="outline" className="w-fit" onClick={add}>
        <Plus /> Nova linha
      </Button>
    </Card>
  );
};
