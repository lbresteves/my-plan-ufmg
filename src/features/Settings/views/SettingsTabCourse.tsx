import { useCourseData, useCourseStore, type ICourse } from '@features/Course';
import { Card, Typography, ViewContent } from '@shared/components';
import { EditableNumber, EditableText } from './EditableField';
import { FieldGrid } from './styles/Settings.styled';

const TEXT_FIELDS = [
  { key: 'name', label: 'Curso' },
  { key: 'institution', label: 'Instituição' },
  { key: 'curriculum', label: 'Currículo' },
  { key: 'track', label: 'Percurso' },
] as const;

const NUMBER_FIELDS = [
  { key: 'totalHours', label: 'Horas do curso' },
  { key: 'minExtensionHours', label: 'Horas mínimas de extensão' },
  { key: 'minSemesterHours', label: 'Mínimo de horas por semestre' },
  { key: 'maxSemesterHours', label: 'Máximo de horas por semestre' },
  { key: 'standardSemesters', label: 'Duração padrão (semestres)' },
  { key: 'maxSemesters', label: 'Prazo máximo (semestres)' },
  { key: 'passingGrade', label: 'Nota para aprovação' },
] as const;

export const SettingsTabCourse = () => {
  const { course, groups } = useCourseData();
  const update = useCourseStore((state) => state.update);
  const save = (change: Partial<ICourse>) => update({ course: { ...course, ...change } });
  const nameOf = (id: string) => groups.find((group) => group.id === id)?.name ?? id;

  return (
    <Card>
      <FieldGrid>
        {TEXT_FIELDS.map(({ key, label }) => (
          <EditableText key={key} label={label} value={course[key]} onSave={(value) => save({ [key]: value })} />
        ))}
        {NUMBER_FIELDS.map(({ key, label }) => (
          <EditableNumber key={key} label={label} value={course[key]} onSave={(value) => save({ [key]: value })} />
        ))}
      </FieldGrid>
      {course.sharedLimits.map((limit, index) => (
        <ViewContent key={limit.groupIds.join()} gap={2}>
          <Typography color="muted">Limite somado de {limit.groupIds.map(nameOf).join(' + ')}</Typography>
          <FieldGrid>
            <EditableNumber
              label="Horas"
              value={limit.hours}
              onSave={(hours) =>
                save({ sharedLimits: course.sharedLimits.map((item, i) => (i === index ? { ...item, hours } : item)) })
              }
            />
          </FieldGrid>
        </ViewContent>
      ))}
    </Card>
  );
};
