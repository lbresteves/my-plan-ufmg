import { useState } from 'react';
import { Plus, Search, Trash2 } from 'lucide-react';
import {
  KIND_LABEL,
  KindStripe,
  removeSubject,
  SubjectFormDialog,
  useCourseData,
  useSubjectGroup,
} from '@features/Course';
import { Button, Card, Input, Typography, ViewContent } from '@shared/components';
import { matchesSearch } from '@shared/utils';
import { SubjectList, SubjectRow } from './styles/Settings.styled';

export const SettingsTabSubjects = () => {
  const { subjects, records } = useCourseData();
  const groupOf = useSubjectGroup();
  const [search, setSearch] = useState('');
  const [editing, setEditing] = useState<{ code?: string } | null>(null);

  const found = subjects.filter((subject) => matchesSearch(search, subject.code, subject.name));
  const isUsed = (code: string) => records.some((record) => record.code === code);

  return (
    <Card>
      <ViewContent flexRow gap={3}>
        <Input
          leftIcon={Search}
          aria-label="Buscar matéria"
          placeholder={`Buscar em ${subjects.length} matérias`}
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />
        <Button onClick={() => setEditing({})}>
          <Plus /> Nova matéria
        </Button>
      </ViewContent>
      <SubjectList as="ul" gap={2}>
        {found.map((subject) => {
          const { group, kind } = groupOf(subject);
          return (
            <SubjectRow key={subject.code} as="li" flexRow centerY justify="between" gap={3}>
              <KindStripe kind={kind} />
              <ViewContent>
                <Typography variant="label">{subject.name}</Typography>
                <Typography variant="caption" color="muted">
                  {subject.code} · {subject.hours} h · {group?.name ?? KIND_LABEL[kind]}
                </Typography>
              </ViewContent>
              <ViewContent flexRow gap={1}>
                <Button variant="outline" size="sm" onClick={() => setEditing({ code: subject.code })}>
                  Editar
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  disabled={isUsed(subject.code)}
                  title={isUsed(subject.code) ? 'Está no seu plano: tire de lá antes' : undefined}
                  aria-label={`Apagar ${subject.code}`}
                  onClick={() => removeSubject(subject.code)}
                >
                  <Trash2 />
                </Button>
              </ViewContent>
            </SubjectRow>
          );
        })}
      </SubjectList>
      {editing && <SubjectFormDialog code={editing.code} onClose={() => setEditing(null)} />}
    </Card>
  );
};
