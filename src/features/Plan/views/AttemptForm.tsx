import { Trash2 } from 'lucide-react';
import {
  isOpen,
  nextSemester,
  removeRecord,
  STATUS_LABEL,
  statusSchema,
  updateRecord,
  useCourseData,
  type IRecord,
} from '@features/Course';
import { Button, FormField, Input, NumberInput, Select } from '@shared/components';
import { toGradeChange } from '../utils/toGradeChange';
import { toSemesterOptions } from '../utils/toSemesterOptions';
import { AttemptBox } from './styles/SubjectDetailsDialog.styled';

const STATUS_OPTIONS = statusSchema.options.map((value) => ({ value, label: STATUS_LABEL[value] }));

export const AttemptForm = ({ record }: { record: IRecord }) => {
  const data = useCourseData();
  const { id } = record;

  return (
    <AttemptBox as="li">
      <FormField label="Semestre" htmlFor={`${id}-semester`}>
        <Select
          id={`${id}-semester`}
          options={toSemesterOptions(data, nextSemester(record.semester))}
          value={record.semester}
          onValueChange={(semester) => updateRecord(id, { semester })}
        />
      </FormField>
      <FormField label="Situação" htmlFor={`${id}-status`}>
        <Select
          id={`${id}-status`}
          options={STATUS_OPTIONS}
          value={record.status}
          onValueChange={(status) => updateRecord(id, { status: statusSchema.parse(status) })}
        />
      </FormField>
      <FormField label="Nota" htmlFor={`${id}-grade`}>
        <NumberInput
          id={`${id}-grade`}
          // Saved on blur, so undo does not go back digit by digit
          key={record.grade}
          defaultValue={record.grade ?? ''}
          placeholder={isOpen(record) ? 'Lançar nota' : 'Sem nota'}
          maxLength={3}
          onBlur={(event) => {
            const change = toGradeChange(record, event.target.value, data.course.passingGrade);
            if (change) updateRecord(id, change);
          }}
        />
      </FormField>
      <Button
        variant="ghost"
        size="icon"
        className="self-end"
        aria-label={`Apagar o registro de ${record.semester}`}
        onClick={() => removeRecord(id)}
      >
        <Trash2 />
      </Button>
      <Input
        aria-label="Observação"
        className="col-span-full"
        defaultValue={record.note}
        placeholder="Observação"
        onBlur={(event) => event.target.value !== record.note && updateRecord(id, { note: event.target.value })}
      />
    </AttemptBox>
  );
};
