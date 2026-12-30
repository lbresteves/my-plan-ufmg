import { Card, Meter, Typography, ViewContent } from '@shared/components';
import { formatNumber, formatPercent } from '@shared/utils';
import { useProgress } from '../hooks/useProgress';
import { describeHours } from '../utils/describeHours';
import { ProgressLine } from './ProgressLine';
import { BigPercent } from './styles/ProgressScreen.styled';

export const ProgressScreen = () => {
  const { course, done, withPlan, average, extension, groups, sharedLimits, trails } = useProgress();
  const { totalHours } = course;

  return (
    <ViewContent gap={4}>
      <Card className="gap-3">
        <ViewContent flexRow wrap justify="between" gap={4}>
          <ViewContent>
            <BigPercent as="h1">{formatPercent(done.percent)}</BigPercent>
            <Typography color="muted">do curso integralizado</Typography>
          </ViewContent>
          <ViewContent>
            <BigPercent as="p">{formatPercent(withPlan.percent)}</BigPercent>
            <Typography color="muted">quando terminar o que está no plano</Typography>
          </ViewContent>
          {average !== null && (
            <ViewContent>
              <BigPercent as="p">{formatNumber(average)}</BigPercent>
              <Typography color="muted">de média geral</Typography>
            </ViewContent>
          )}
        </ViewContent>
        <Meter label="Curso" done={done.hours} planned={withPlan.hours - done.hours} total={totalHours} />
        <Typography>
          {describeHours({ done: done.hours, planned: withPlan.hours - done.hours, required: totalHours })}
        </Typography>
      </Card>
      <Card>
        <Typography variant="subtitle">Por grupo</Typography>
        <ViewContent as="ul" gap={4}>
          {groups.map(({ group, excess, ...hours }) => (
            <ProgressLine
              key={group.id}
              title={group.name}
              {...hours}
              total={group.minHours || group.maxHours}
              note={
                group.minHours
                  ? describeHours({ ...hours, required: group.minHours, excess })
                  : `${hours.done + hours.planned} h, opcional até ${group.maxHours} h`
              }
            />
          ))}
          {sharedLimits.map(({ names, hours, ...limit }) => (
            <ProgressLine
              key={names.join()}
              title={`Somando: ${names.join(' + ')}`}
              {...limit}
              total={hours}
              note={describeHours({ ...limit, required: hours })}
            />
          ))}
          <ProgressLine
            title="Extensão (dentro das matérias acima)"
            done={extension.done}
            planned={extension.withPlan - extension.done}
            total={course.minExtensionHours}
            note={describeHours({
              done: extension.done,
              planned: extension.withPlan - extension.done,
              required: course.minExtensionHours,
            })}
          />
        </ViewContent>
      </Card>
      {trails.length > 0 && (
        <Card>
          <ViewContent gap={1}>
            <Typography variant="subtitle">Trilhas</Typography>
            <Typography color="muted">Quanto do que você fez e planejou está em cada caminho.</Typography>
          </ViewContent>
          <ViewContent as="ul" gap={4}>
            {trails.map(({ trail, total, ...hours }) => (
              <ProgressLine
                key={trail.id}
                title={trail.name}
                done={hours.done}
                planned={hours.withPlan - hours.done}
                total={total}
                note={`${hours.done} h feitas + ${hours.withPlan - hours.done} h planejadas, de ${total} h listadas`}
              />
            ))}
          </ViewContent>
        </Card>
      )}
    </ViewContent>
  );
};
