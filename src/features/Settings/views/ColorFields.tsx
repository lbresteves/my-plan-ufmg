import { useId } from 'react';
import { useCourseData, useCourseStore, type IPreferences } from '@features/Course';
import { FormField, Typography, ViewContent } from '@shared/components';
import { COLOR_LABEL } from '../utils/constants';
import { ColorInput } from './styles/Settings.styled';

interface IColorFieldsProps {
  title: string;
  colors: readonly (keyof IPreferences['colors'])[];
}

export const ColorFields = ({ title, colors }: IColorFieldsProps) => {
  const id = useId();
  const { preferences } = useCourseData();
  const update = useCourseStore((state) => state.update);

  const save = (key: keyof IPreferences['colors'], color: string) =>
    update({ preferences: { ...preferences, colors: { ...preferences.colors, [key]: color } } });

  return (
    <ViewContent gap={3}>
      <Typography variant="label">{title}</Typography>
      <ViewContent flexRow wrap gap={6}>
        {colors.map((key) => (
          <FormField key={key} label={COLOR_LABEL[key]} htmlFor={`${id}-${key}`}>
            <ColorInput
              id={`${id}-${key}`}
              type="color"
              value={preferences.colors[key]}
              onChange={(event) => save(key, event.target.value)}
            />
          </FormField>
        ))}
      </ViewContent>
    </ViewContent>
  );
};
