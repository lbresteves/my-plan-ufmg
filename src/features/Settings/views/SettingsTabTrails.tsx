import { Plus, Trash2 } from 'lucide-react';
import { useCourseData, useCourseStore, useSubjectMap, type ITrail } from '@features/Course';
import { Button, Card, Typography, ViewContent } from '@shared/components';
import { EditableText } from './EditableField';

const toCodes = (text: string) => [
  ...new Set(
    text
      .toUpperCase()
      .split(/[\s,;]+/)
      .filter(Boolean),
  ),
];

export const SettingsTabTrails = () => {
  const { trails } = useCourseData();
  const update = useCourseStore((state) => state.update);
  const subjects = useSubjectMap();

  const save = (id: string, change: Partial<ITrail>) =>
    update({ trails: trails.map((trail) => (trail.id === id ? { ...trail, ...change } : trail)) });
  const add = () => update({ trails: [...trails, { id: crypto.randomUUID(), name: 'Nova trilha', codes: [] }] });

  return (
    <ViewContent gap={4}>
      <Typography color="muted">
        Cada trilha é uma lista de matérias. Ela vira filtro ao adicionar e aparece em Progresso.
      </Typography>
      {trails.map((trail) => {
        const unknown = trail.codes.filter((code) => !subjects.has(code));
        return (
          <Card key={trail.id} className="gap-4">
            <EditableText label="Nome" value={trail.name} onSave={(name) => save(trail.id, { name })} />
            <EditableText
              label="Códigos das matérias, separados por espaço"
              value={trail.codes.join(' ')}
              onSave={(text) => save(trail.id, { codes: toCodes(text) })}
            />
            {unknown.length > 0 && (
              <Typography color="destructive">Não existem no catálogo: {unknown.join(', ')}</Typography>
            )}
            <Typography variant="caption" color="muted">
              {trail.codes.map((code) => subjects.get(code)?.name ?? code).join(' · ')}
            </Typography>
            <Button
              variant="ghost"
              className="w-fit"
              onClick={() => update({ trails: trails.filter((item) => item.id !== trail.id) })}
            >
              <Trash2 /> Apagar trilha
            </Button>
          </Card>
        );
      })}
      <Button variant="outline" className="w-fit" onClick={add}>
        <Plus /> Nova trilha
      </Button>
    </ViewContent>
  );
};
