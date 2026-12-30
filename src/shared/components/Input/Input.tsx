import type { ComponentProps } from 'react';
import type { LucideIcon } from 'lucide-react';
import { InputContainer, InputField, LeftIconContainer, RightIconButton } from './Input.styled';

export interface IInputProps extends ComponentProps<'input'> {
  leftIcon?: LucideIcon;
  rightIcon?: LucideIcon;
  rightIconTooltip?: string;
  onRightIconClick?: () => void;
}

export const Input = ({
  leftIcon: LeftIcon,
  rightIcon: RightIcon,
  rightIconTooltip,
  onRightIconClick,
  disabled,
  ...props
}: IInputProps) => (
  <InputContainer>
    {LeftIcon && (
      <LeftIconContainer>
        <LeftIcon data-testid="input-left-icon" />
      </LeftIconContainer>
    )}
    <InputField disabled={disabled} hasLeftIcon={!!LeftIcon} hasRightIcon={!!RightIcon} {...props} />
    {RightIcon && (
      <RightIconButton
        flexRow
        centerX
        centerY
        aria-label={rightIconTooltip}
        title={rightIconTooltip}
        disabled={disabled}
        onPress={onRightIconClick}
      >
        <RightIcon />
      </RightIconButton>
    )}
  </InputContainer>
);
