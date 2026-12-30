import { useState } from 'react';
import {
  Button,
  CheckboxField,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  FormField,
  Input,
  NumberInput,
  Select,
  Typography,
  ViewContent,
} from '@shared/components';
import { useCourseData, useSubjectMap } from '../hooks/useCourse';
import { saveSubject } from '../store/records';
import { fromSubjectForm, toSubjectForm, type ISubjectForm } from '../utils/subjectForm';
import { FieldGrid, WideField } from './styles/SubjectFormDialog.styled';

interface ISubjectFormDialogProps {
  /** Without a code, creates a new subject */
  code?: string;
  onClose: () => void;
}

export const SubjectFormDialog = ({ code, onClose }: ISubjectFormDialogProps) => {
  const { groups } = useCourseData();
  const subjects = useSubjectMap();
  const [form, setForm] = useState(() => toSubjectForm(subjects.get(code ?? '')));
  const [error, setError] = useState('');

  const setField = (change: Partial<ISubjectForm>) => setForm((current) => ({ ...current, ...change }));
  const groupOptions = [
    { value: '', label: 'Extracurricular (não conta)' },
    ...groups.map((group) => ({ value: group.id, label: group.name })),
  ];

  const handleSave = () => {
    const result = fromSubjectForm(form);
    if (!result.success) return setError('Preencha o código e as horas.');
    if (!code && subjects.has(result.data.code)) return setError('Já existe uma matéria com esse código.');
    saveSubject(result.data);
    onClose();
  };

  return (
    <Dialog open onOpenChange={(open) => !open && onClose()}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{code ? `Editar ${code}` : 'Nova matéria ou atividade'}</DialogTitle>
          <DialogDescription>Serve também para voluntariado, eventos e outras horas.</DialogDescription>
        </DialogHeader>
        <FieldGrid>
          <FormField label="Código" htmlFor="subject-code">
            <Input
              id="subject-code"
              value={form.code}
              disabled={!!code}
              placeholder="Ex.: DCC057"
              onChange={(event) => setField({ code: event.target.value })}
            />
          </FormField>
          <FormField label="Horas" htmlFor="subject-hours">
            <NumberInput
              id="subject-hours"
              value={form.hours}
              onChange={(event) => setField({ hours: event.target.value })}
            />
          </FormField>
          <WideField>
            <FormField label="Nome" htmlFor="subject-name">
              <Input id="subject-name" value={form.name} onChange={(event) => setField({ name: event.target.value })} />
            </FormField>
          </WideField>
          <FormField label="Grupo" htmlFor="subject-group">
            <Select
              id="subject-group"
              options={groupOptions}
              value={form.groupId}
              onValueChange={(groupId) => setField({ groupId })}
            />
          </FormField>
          <FormField label="Período na grade ideal" htmlFor="subject-period">
            <NumberInput
              id="subject-period"
              value={form.suggestedPeriod}
              placeholder="Vazio se não tiver"
              onChange={(event) => setField({ suggestedPeriod: event.target.value })}
            />
          </FormField>
          <WideField>
            <FormField label="Pré-requisitos (códigos separados por espaço)" htmlFor="subject-prerequisites">
              <Input
                id="subject-prerequisites"
                value={form.prerequisites}
                disabled={form.arePrerequisitesUnknown}
                placeholder="Vazio se não houver"
                onChange={(event) => setField({ prerequisites: event.target.value })}
              />
            </FormField>
          </WideField>
        </FieldGrid>
        <ViewContent gap={3}>
          <CheckboxField
            label="Não sei os pré-requisitos"
            isChecked={form.arePrerequisitesUnknown}
            onChange={(arePrerequisitesUnknown) => setField({ arePrerequisitesUnknown })}
          />
          <CheckboxField
            label="Conta como extensão"
            isChecked={form.isExtension}
            onChange={(isExtension) => setField({ isExtension })}
          />
          <CheckboxField
            label="Pode ser cursada mais de uma vez (tópicos)"
            isChecked={form.isRepeatable}
            onChange={(isRepeatable) => setField({ isRepeatable })}
          />
        </ViewContent>
        {error && (
          <Typography color="destructive" role="alert">
            {error}
          </Typography>
        )}
        <DialogFooter>
          <Button variant="outline" onClick={onClose}>
            Cancelar
          </Button>
          <Button onClick={handleSave}>Salvar</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
