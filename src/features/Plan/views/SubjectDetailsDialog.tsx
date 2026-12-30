import {
  addRecord,
  getUnlocked,
  getUpcomingSemester,
  KIND_LABEL,
  useCourseData,
  useSubjectGroup,
  useSubjectMap,
} from '@features/Course';
import {
  Button,
  Chip,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  Typography,
  ViewContent,
} from '@shared/components';
import { AttemptForm } from './AttemptForm';
import { SubjectChips } from './SubjectChips';

interface ISubjectDetailsDialogProps {
  code: string;
  onEdit: () => void;
  onClose: () => void;
}

export const SubjectDetailsDialog = ({ code, onEdit, onClose }: ISubjectDetailsDialogProps) => {
  const { records, trails } = useCourseData();
  const subjects = useSubjectMap();
  const groupOf = useSubjectGroup();

  const subject = subjects.get(code);
  const { group, kind } = groupOf(subject);
  const attempts = records.filter((record) => record.code === code || record.equivalentTo === code);
  const inTrails = trails.filter((trail) => trail.codes.includes(code));
  const next = getUpcomingSemester(records);

  return (
    <Dialog open onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="md:w-160">
        <DialogHeader>
          <DialogTitle>{subject?.name ?? code}</DialogTitle>
          <DialogDescription>
            {code} · {subject?.hours ?? '?'} h
          </DialogDescription>
        </DialogHeader>
        <ViewContent flexRow wrap gap={2}>
          <Chip tone="brand">{group?.name ?? KIND_LABEL[kind]}</Chip>
          {subject?.isExtension && <Chip>Extensão</Chip>}
          {inTrails.map((trail) => (
            <Chip key={trail.id}>Trilha {trail.name}</Chip>
          ))}
        </ViewContent>
        <SubjectChips title="Precisa de" codes={subject?.prerequisites ?? null} />
        <SubjectChips title="Libera" codes={getUnlocked(code, subjects.values()).map((item) => item.code)} />
        <ViewContent gap={2}>
          <Typography variant="label">Histórico</Typography>
          <ViewContent as="ul" gap={2}>
            {attempts.map((record) => (
              <AttemptForm key={record.id} record={record} />
            ))}
          </ViewContent>
          {attempts.length === 0 && <Typography color="muted">Ainda não está no seu plano.</Typography>}
        </ViewContent>
        <DialogFooter>
          <Button variant="outline" onClick={onEdit}>
            Editar matéria
          </Button>
          <Button onClick={() => addRecord(code, next)}>
            {attempts.length ? 'Registrar outra tentativa' : `Planejar para ${next}`}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
