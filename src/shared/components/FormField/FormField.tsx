import type { ReactNode } from 'react';
import { Label } from '../Label/Label';
import { Typography } from '../Typography/Typography';
import { ViewContent } from '../ViewContent/ViewContent';

export interface IFormFieldProps {
  label: string;
  htmlFor?: string;
  error?: string;
  labelAction?: ReactNode;
  children: ReactNode;
}

export const FormField = ({ label, htmlFor, error, labelAction, children }: IFormFieldProps) => (
  <ViewContent gap={2}>
    <ViewContent flexRow centerY justify="between">
      <Label htmlFor={htmlFor}>{label}</Label>
      {labelAction}
    </ViewContent>
    {children}
    {error && (
      <Typography variant="caption" color="destructive" role="alert">
        {error}
      </Typography>
    )}
  </ViewContent>
);
