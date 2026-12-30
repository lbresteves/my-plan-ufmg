import { Meter, Typography, ViewContent } from '@shared/components';

interface IProgressLineProps {
  title: string;
  done: number;
  planned: number;
  total: number;
  note: string;
}

export const ProgressLine = ({ title, done, planned, total, note }: IProgressLineProps) => (
  <ViewContent as="li" gap={2}>
    <ViewContent flexRow wrap justify="between" gap={2}>
      <Typography variant="label">{title}</Typography>
      <Typography color="muted">{note}</Typography>
    </ViewContent>
    <Meter label={title} done={done} planned={planned} total={total} />
  </ViewContent>
);
