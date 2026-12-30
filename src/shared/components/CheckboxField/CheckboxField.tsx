import { useId } from 'react';
import { Checkbox } from '../Checkbox/Checkbox';
import { Label } from '../Label/Label';
import { ViewContent } from '../ViewContent/ViewContent';

export interface ICheckboxFieldProps {
  label: string;
  isChecked: boolean;
  onChange: (isChecked: boolean) => void;
}

export const CheckboxField = ({ label, isChecked, onChange }: ICheckboxFieldProps) => {
  const id = useId();
  return (
    <ViewContent flexRow centerY gap={2}>
      <Checkbox id={id} checked={isChecked} onCheckedChange={onChange} />
      <Label htmlFor={id}>{label}</Label>
    </ViewContent>
  );
};
