import type { ComponentProps } from 'react';
import { SelectField } from './Select.styled';

export interface ISelectOption {
  value: string;
  label: string;
}

export interface ISelectProps extends Omit<ComponentProps<typeof SelectField>, 'onChange' | 'children'> {
  options: ISelectOption[];
  onValueChange?: (value: string) => void;
}

export const Select = ({ options, onValueChange, ...props }: ISelectProps) => (
  <SelectField onChange={(event) => onValueChange?.(event.target.value)} {...props}>
    {options.map((option) => (
      <option key={option.value} value={option.value}>
        {option.label}
      </option>
    ))}
  </SelectField>
);
