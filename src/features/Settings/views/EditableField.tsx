import { useId } from 'react';
import { FormField, Input, NumberInput } from '@shared/components';

interface IEditableFieldProps {
  label: string;
  value: string;
  onSave: (value: string) => void;
}

/** Saves when leaving the field, so undo does not go back letter by letter. */
export const EditableText = ({ label, value, onSave }: IEditableFieldProps) => {
  const id = useId();
  return (
    <FormField label={label} htmlFor={id}>
      <Input
        id={id}
        key={value}
        defaultValue={value}
        onBlur={(event) => event.target.value !== value && onSave(event.target.value)}
      />
    </FormField>
  );
};

interface IEditableNumberProps {
  label: string;
  value: number;
  onSave: (value: number) => void;
}

export const EditableNumber = ({ label, value, onSave }: IEditableNumberProps) => {
  const id = useId();
  return (
    <FormField label={label} htmlFor={id}>
      <NumberInput
        id={id}
        key={value}
        defaultValue={value}
        onBlur={(event) => {
          if (event.target.value === '') event.target.value = String(value);
          else if (Number(event.target.value) !== value) onSave(Number(event.target.value));
        }}
      />
    </FormField>
  );
};
