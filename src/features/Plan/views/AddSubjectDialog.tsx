import { useState } from 'react';
import { Search } from 'lucide-react';
import { DayFilter, nextSemester, useCourseData } from '@features/Course';
import {
  Button,
  CheckboxField,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  Input,
  Select,
  Typography,
  ViewContent,
} from '@shared/components';
import { useSubjectSearch } from '../hooks/useSubjectSearch';
import { toSemesterOptions } from '../utils/toSemesterOptions';
import { AddSubjectItem } from './AddSubjectItem';
import { FilterGrid, ResultList } from './styles/AddSubjectDialog.styled';

interface IAddSubjectDialogProps {
  semester: string;
  onCreate: () => void;
  onClose: () => void;
}

export const AddSubjectDialog = ({ semester: initialSemester, onCreate, onClose }: IAddSubjectDialogProps) => {
  const data = useCourseData();
  const [semester, setSemester] = useState(initialSemester);
  const { filters, setFilter, results, hasOfferings } = useSubjectSearch(semester);

  const groupOptions = [
    { value: '', label: 'Todos os grupos' },
    ...data.groups.map((group) => ({ value: group.id, label: group.name })),
  ];
  const trailOptions = [
    { value: '', label: 'Todas as trilhas' },
    ...data.trails.map((trail) => ({ value: trail.id, label: trail.name })),
  ];

  return (
    <Dialog open onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="md:w-180">
        <DialogHeader>
          <DialogTitle>Adicionar em {semester}</DialogTitle>
          <DialogDescription>A janela fica aberta para você adicionar várias.</DialogDescription>
        </DialogHeader>
        <Input
          autoFocus
          leftIcon={Search}
          aria-label="Buscar matéria"
          placeholder="Nome ou código"
          value={filters.search}
          onChange={(event) => setFilter({ search: event.target.value })}
        />
        <FilterGrid>
          <Select
            aria-label="Semestre"
            options={toSemesterOptions(data, nextSemester(semester))}
            value={semester}
            onValueChange={setSemester}
          />
          <Select
            aria-label="Grupo"
            options={groupOptions}
            value={filters.groupId}
            onValueChange={(groupId) => setFilter({ groupId })}
          />
          <Select
            aria-label="Trilha"
            options={trailOptions}
            value={filters.trailId}
            onValueChange={(trailId) => setFilter({ trailId })}
          />
        </FilterGrid>
        {hasOfferings && (
          <ViewContent flexRow wrap centerY justify="between" gap={3}>
            <DayFilter days={filters.days} onChange={(days) => setFilter({ days })} />
            <CheckboxField
              label={`Só as que têm turma em ${semester}`}
              isChecked={filters.isOfferedOnly}
              onChange={(isOfferedOnly) => setFilter({ isOfferedOnly })}
            />
          </ViewContent>
        )}
        <ResultList as="ul" gap={2}>
          {results.map((result) => (
            <AddSubjectItem key={result.subject.code} semester={semester} {...result} />
          ))}
          {results.length === 0 && <Typography color="muted">Nenhuma matéria com esses filtros.</Typography>}
        </ResultList>
        <DialogFooter>
          <ViewContent flexRow centerY gap={2}>
            <Typography color="muted">Não achou?</Typography>
            <Button variant="outline" onClick={onCreate}>
              Cadastrar
            </Button>
          </ViewContent>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
