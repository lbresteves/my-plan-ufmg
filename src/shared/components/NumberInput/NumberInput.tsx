import type { ChangeEvent } from 'react';
import { onlyDigits } from '../../utils/onlyDigits';
import { Input, type IInputProps } from '../Input/Input';

export const NumberInput = ({ onChange, ...props }: IInputProps) => {
  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    event.target.value = onlyDigits(event.target.value);
    onChange?.(event);
  };

  return <Input inputMode="numeric" onChange={handleChange} {...props} />;
};
