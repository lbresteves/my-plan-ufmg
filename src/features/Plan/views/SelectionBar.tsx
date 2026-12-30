import { getUnlocked, useSubjectMap } from '@features/Course';
import { Button, Typography, ViewContent } from '@shared/components';
import { BarBox } from './styles/SelectionBar.styled';

interface ISelectionBarProps {
  code: string;
  onOpenDetails: () => void;
}

const toText = (codes: string[] | null) => {
  if (!codes) return 'não sei, confira no SIGA';
  return codes.join(', ') || 'nada';
};

export const SelectionBar = ({ code, onOpenDetails }: ISelectionBarProps) => {
  const subjects = useSubjectMap();
  const subject = subjects.get(code);
  const unlocked = getUnlocked(code, subjects.values()).map((item) => item.code);

  return (
    <BarBox flexRow centerY justify="between" gap={4} data-keep-selection>
      <ViewContent gap={1}>
        <Typography variant="label" color="inherit">
          {code} · {subject?.name}
        </Typography>
        <Typography variant="caption" color="inherit">
          Precisa de: {toText(subject?.prerequisites ?? null)}
        </Typography>
        <Typography variant="caption" color="inherit" className="line-clamp-2">
          Libera: {toText(unlocked)}
        </Typography>
      </ViewContent>
      <Button onClick={onOpenDetails}>Detalhes e notas</Button>
    </BarBox>
  );
};
