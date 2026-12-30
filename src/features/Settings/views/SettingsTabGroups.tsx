import { Plus, Trash2 } from 'lucide-react';
import { KIND_LABEL, kindSchema, useCourseData, useCourseStore, type IGroup } from '@features/Course';
import { Button, Card, FormField, Select, Typography, ViewContent } from '@shared/components';
import { EditableNumber, EditableText } from './EditableField';
import { IdealSlots } from './IdealSlots';
import { GroupRow } from './styles/Settings.styled';

const KIND_OPTIONS = kindSchema.options.map((value) => ({ value, label: KIND_LABEL[value] }));

const createGroup = (): IGroup => ({
  id: crypto.randomUUID(),
  name: 'Novo grupo',
  kind: 'elective',
  minHours: 0,
  maxHours: 60,
});

export const SettingsTabGroups = () => {
  const { groups, subjects, idealSlots } = useCourseData();
  const update = useCourseStore((state) => state.update);

  const save = (id: string, change: Partial<IGroup>) =>
    update({ groups: groups.map((group) => (group.id === id ? { ...group, ...change } : group)) });
  const isUsed = (id: string) =>
    subjects.some((subject) => subject.groupId === id) || idealSlots.some((slot) => slot.groupId === id);

  return (
    <ViewContent gap={4}>
      <Card>
        <Typography color="muted">Grupo com matérias não pode ser apagado: mude as matérias de grupo antes.</Typography>
        <ViewContent as="ul" gap={3}>
          {groups.map((group) => (
            <GroupRow key={group.id} as="li">
              <EditableText label="Nome" value={group.name} onSave={(name) => save(group.id, { name })} />
              <FormField label="Tipo" htmlFor={`${group.id}-kind`}>
                <Select
                  id={`${group.id}-kind`}
                  options={KIND_OPTIONS}
                  value={group.kind}
                  onValueChange={(kind) => save(group.id, { kind: kindSchema.parse(kind) })}
                />
              </FormField>
              <EditableNumber
                label="Mínimo (h)"
                value={group.minHours}
                onSave={(minHours) => save(group.id, { minHours })}
              />
              <EditableNumber
                label="Máximo (h)"
                value={group.maxHours}
                onSave={(maxHours) => save(group.id, { maxHours })}
              />
              <Button
                variant="ghost"
                size="icon"
                disabled={isUsed(group.id)}
                aria-label={`Apagar ${group.name}`}
                onClick={() => update({ groups: groups.filter((item) => item.id !== group.id) })}
              >
                <Trash2 />
              </Button>
            </GroupRow>
          ))}
        </ViewContent>
        <Button variant="outline" className="w-fit" onClick={() => update({ groups: [...groups, createGroup()] })}>
          <Plus /> Novo grupo
        </Button>
      </Card>
      <IdealSlots />
    </ViewContent>
  );
};
