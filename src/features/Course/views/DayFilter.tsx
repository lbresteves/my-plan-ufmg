import { ViewContent } from '@shared/components';
import type { TDay } from '../types/course';
import { DAYS } from '../utils/constants';
import { DayButton } from './styles/DayFilter.styled';

interface IDayFilterProps {
  days: TDay[];
  onChange: (days: TDay[]) => void;
}

export const DayFilter = ({ days, onChange }: IDayFilterProps) => {
  const toggle = (day: TDay) => onChange(days.includes(day) ? days.filter((item) => item !== day) : [...days, day]);
  return (
    <ViewContent flexRow wrap gap={1} role="group" aria-label="Dias com aula">
      {DAYS.map((day) => (
        <DayButton
          key={day}
          aria-pressed={days.includes(day)}
          isActive={days.includes(day)}
          onPress={() => toggle(day)}
        >
          {day}
        </DayButton>
      ))}
    </ViewContent>
  );
};
