import type { ReactNode } from 'react';
import { Chip, Typography, ViewContent } from '@shared/components';
import type { IPlanRow } from '../types/plan';
import { formatNumber } from '@shared/utils';
import { RowFooter, RowHeader } from './styles/PlanMap.styled';

interface IPlanRowProps {
  row: IPlanRow;
  /** What dropping the dragged card here would break */
  dropProblem?: string | null;
  children: ReactNode;
}

/** What the map and the list share: the semester on the left and the progress below. */
export const PlanRow = ({ row, dropProblem, children }: IPlanRowProps) => (
  <>
    <ViewContent flexRow gap={4}>
      <RowHeader gap={1}>
        <Typography variant="subtitle">{row.title}</Typography>
        <Typography variant="caption" color="muted">
          {row.subtitle}
        </Typography>
        <Typography variant="caption" color="muted">
          {row.hours} h
        </Typography>
        {row.average !== null && (
          <Typography variant="caption" color="muted">
            Média {formatNumber(row.average)}
          </Typography>
        )}
        {row.badge && <Chip tone="brand">{row.badge}</Chip>}
      </RowHeader>
      {children}
    </ViewContent>
    <RowFooter flexRow centerY wrap gap={3}>
      <Typography variant="label" as="p">
        {row.progressText}
      </Typography>
      {[...row.warnings, ...(dropProblem ? [dropProblem] : [])].map((warning) => (
        <Chip key={warning} tone="warning">
          {warning}
        </Chip>
      ))}
    </RowFooter>
  </>
);
