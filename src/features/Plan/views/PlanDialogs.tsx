import { SubjectFormDialog } from '@features/Course';
import type { TPlanDialog } from '../types/plan';
import { AddSubjectDialog } from './AddSubjectDialog';
import { SubjectDetailsDialog } from './SubjectDetailsDialog';

interface IPlanDialogsProps {
  dialog: TPlanDialog;
  onChange: (dialog: TPlanDialog) => void;
}

export const PlanDialogs = ({ dialog, onChange }: IPlanDialogsProps) => {
  const close = () => onChange(null);

  if (dialog?.type === 'details') {
    const { code } = dialog;
    return <SubjectDetailsDialog code={code} onEdit={() => onChange({ type: 'subject', code })} onClose={close} />;
  }
  if (dialog?.type === 'add') {
    const { semester } = dialog;
    return (
      <AddSubjectDialog semester={semester} onCreate={() => onChange({ type: 'create', semester })} onClose={close} />
    );
  }
  if (dialog?.type === 'subject') return <SubjectFormDialog code={dialog.code} onClose={close} />;
  if (dialog?.type === 'create') {
    // Back to the list, to add the new subject to the semester
    const { semester } = dialog;
    return <SubjectFormDialog onClose={() => onChange({ type: 'add', semester })} />;
  }
  return null;
};
