import { Plus } from 'lucide-react';
import {
  addRecord,
  formatMeetings,
  KIND_LABEL,
  KindStripe,
  useSubjectGroup,
  type IOffering,
  type ISubject,
} from '@features/Course';
import { Button, Chip, Typography, ViewContent } from '@shared/components';
import { ResultItem } from './styles/AddSubjectDialog.styled';

interface IAddSubjectItemProps {
  subject: ISubject;
  missing: string[];
  /** Sections on the chosen days */
  sections: IOffering[];
  isInPlan: boolean;
  semester: string;
}

export const AddSubjectItem = ({ subject, missing, sections, isInPlan, semester }: IAddSubjectItemProps) => {
  const { group, kind } = useSubjectGroup()(subject);
  return (
    <ResultItem as="li" flexRow centerY justify="between" gap={3}>
      <KindStripe kind={kind} />
      <ViewContent gap={1}>
        <Typography variant="label">{subject.name}</Typography>
        <Typography variant="caption" color="muted">
          {subject.code} · {subject.hours} h · {group?.name ?? KIND_LABEL[kind]}
        </Typography>
        {sections.map((section) => (
          <Typography key={section.id} variant="caption">
            {[section.section, section.topic, formatMeetings(section)].filter(Boolean).join(' · ')}
          </Typography>
        ))}
        {missing.length > 0 && <Chip tone="warning">Falta antes: {missing.join(', ')}</Chip>}
      </ViewContent>
      <Button size="sm" variant="outline" disabled={isInPlan} onClick={() => addRecord(subject.code, semester)}>
        {!isInPlan && <Plus />}
        {isInPlan ? 'Já no plano' : 'Adicionar'}
      </Button>
    </ResultItem>
  );
};
