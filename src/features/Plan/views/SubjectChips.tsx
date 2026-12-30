import { useSubjectMap } from '@features/Course';
import { Chip, Typography, ViewContent } from '@shared/components';

interface ISubjectChipsProps {
  title: string;
  /** null: unknown */
  codes: string[] | null;
}

export const SubjectChips = ({ title, codes }: ISubjectChipsProps) => {
  const subjects = useSubjectMap();
  return (
    <ViewContent gap={2}>
      <Typography variant="label">{title}</Typography>
      <ViewContent flexRow wrap gap={2}>
        {codes?.map((code) => (
          <Chip key={code}>
            {code} · {subjects.get(code)?.name ?? 'fora do catálogo'}
          </Chip>
        ))}
        {codes?.length === 0 && <Typography color="muted">Nada</Typography>}
        {!codes && <Typography color="muted">Não sei. Confira no SIGA.</Typography>}
      </ViewContent>
    </ViewContent>
  );
};
