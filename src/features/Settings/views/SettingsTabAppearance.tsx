import { DEFAULT_PREFERENCES, useCourseData, useCourseStore, type IPreferences } from '@features/Course';
import { Button, Card, CheckboxField } from '@shared/components';
import { KIND_COLORS, TONE_COLORS } from '../utils/constants';
import { ColorFields } from './ColorFields';
import { EditableNumber } from './EditableField';
import { FieldGrid } from './styles/Settings.styled';

export const SettingsTabAppearance = () => {
  const { preferences } = useCourseData();
  const update = useCourseStore((state) => state.update);
  const save = (change: Partial<IPreferences>) => update({ preferences: { ...preferences, ...change } });

  return (
    <Card>
      <FieldGrid>
        <EditableNumber
          label="Nota alta a partir de"
          value={preferences.highGrade}
          onSave={(highGrade) => save({ highGrade })}
        />
      </FieldGrid>
      <ColorFields title="Tipo da matéria (faixa ao lado do card)" colors={KIND_COLORS} />
      <ColorFields title="Resultado (fundo do card)" colors={TONE_COLORS} />
      <CheckboxField
        label="Mostrar todas as setas no mapa, mesmo sem matéria selecionada"
        isChecked={preferences.areArrowsAlwaysVisible}
        onChange={(areArrowsAlwaysVisible) => save({ areArrowsAlwaysVisible })}
      />
      <Button variant="outline" className="w-fit" onClick={() => save(DEFAULT_PREFERENCES)}>
        Voltar ao padrão
      </Button>
    </Card>
  );
};
