import { Card, Select, Typography, ViewContent } from '@shared/components';
import { useSchedule } from '../hooks/useSchedule';
import { Catalog } from './Catalog';
import { ChosenSections } from './ChosenSections';
import { ScheduleSummary } from './ScheduleSummary';
import { SemesterPicker } from './styles/ScheduleScreen.styled';
import { WeekPanel } from './WeekPanel';

export const ScheduleScreen = () => {
  const schedule = useSchedule();
  const { semester, semesters, setSemester } = schedule;

  if (!semesters.length) {
    return (
      <Card>
        <Typography>Ainda não há turmas cadastradas. Importe o CSV de ofertas em Configurações, aba Dados.</Typography>
      </Card>
    );
  }

  return (
    <ViewContent gap={4}>
      <ViewContent flexRow wrap centerY justify="between" gap={4}>
        <ViewContent gap={1}>
          <Typography variant="title">Montar horário de {semester}</Typography>
          <Typography color="muted">Arraste as turmas para a semana. O que bater fica vermelho.</Typography>
        </ViewContent>
        <SemesterPicker>
          <Select
            aria-label="Semestre"
            options={semesters.map((value) => ({ value, label: value }))}
            value={semester}
            onValueChange={setSemester}
          />
        </SemesterPicker>
      </ViewContent>
      <ViewContent flexRow gap={4}>
        <Catalog schedule={schedule} />
        <ViewContent fit gap={4} className="min-w-0">
          <ScheduleSummary schedule={schedule} />
          <WeekPanel schedule={schedule} />
          <ChosenSections schedule={schedule} />
        </ViewContent>
      </ViewContent>
    </ViewContent>
  );
};
