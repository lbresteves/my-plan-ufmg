import { DoneBar, MeterTrack, PlannedBar } from './Meter.styled';

export interface IMeterProps {
  label: string;
  done: number;
  planned: number;
  total: number;
}

const toWidth = (value: number, total: number) => ({
  width: `${total > 0 ? Math.min(100, (value / total) * 100) : 0}%`,
});

/** Bar with what is done and, lighter, what is still planned. */
export const Meter = ({ label, done, planned, total }: IMeterProps) => (
  <MeterTrack flexRow role="meter" aria-label={label} aria-valuemin={0} aria-valuemax={total} aria-valuenow={done}>
    <DoneBar style={toWidth(done, total)} />
    <PlannedBar style={toWidth(planned, total)} />
  </MeterTrack>
);
