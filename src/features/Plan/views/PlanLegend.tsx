import { KIND_LABEL, useCourseData } from '@features/Course';
import { Typography, ViewContent } from '@shared/components';
import type { TPlanTab } from '../types/plan';
import { KindDot, ToneSwatch } from './styles/PlanLegend.styled';

const KINDS = ['required', 'elective', 'extra', 'humanities'] as const;

const IDEAL_TONES = [
  { tone: 'passed', label: 'Feita ou dispensada' },
  { tone: 'planned', label: 'Ainda não feita' },
] as const;

export const PlanLegend = ({ tab }: { tab: TPlanTab }) => {
  const { preferences, course } = useCourseData();
  const { highGrade } = preferences;
  const planTones = [
    { tone: 'high', label: `Nota ${highGrade} ou mais` },
    { tone: 'passed', label: `Aprovada abaixo de ${highGrade}` },
    { tone: 'failed', label: `Reprovada (abaixo de ${course.passingGrade})` },
    { tone: 'exempt', label: 'Dispensada' },
    { tone: 'planned', label: 'Planejada' },
  ] as const;
  const tones = tab === 'ideal' ? IDEAL_TONES : planTones;

  return (
    <ViewContent flexRow wrap gap={4}>
      {KINDS.map((kind) => (
        <ViewContent key={kind} flexRow centerY gap={1}>
          <KindDot kind={kind} />
          <Typography variant="caption" color="muted">
            {KIND_LABEL[kind]}
          </Typography>
        </ViewContent>
      ))}
      {tones.map(({ tone, label }) => (
        <ViewContent key={tone} flexRow centerY gap={1}>
          <ToneSwatch tone={tone} />
          <Typography variant="caption" color="muted">
            {label}
          </Typography>
        </ViewContent>
      ))}
    </ViewContent>
  );
};
