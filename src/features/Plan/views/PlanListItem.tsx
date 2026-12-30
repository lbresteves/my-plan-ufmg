import { X } from 'lucide-react';
import { KIND_LABEL, KindStripe, removeRecord } from '@features/Course';
import { Button, Chip, Typography, ViewContent } from '@shared/components';
import { toPressProps } from '@shared/utils';
import type { TCardDragProps } from '../hooks/useDragRecord';
import type { IPlanCard } from '../types/plan';
import { ItemBox, ItemButton } from './styles/PlanList.styled';

interface IPlanListItemProps {
  card: IPlanCard;
  isSelected: boolean;
  onSelect: () => void;
  dragProps: TCardDragProps;
}

export const PlanListItem = ({ card, isSelected, onSelect, dragProps }: IPlanListItemProps) => {
  const { editableRecordId } = card;
  const isMovable = !!editableRecordId;
  const pressProps = card.code ? { ...toPressProps(onSelect), 'aria-pressed': isSelected } : {};
  return (
    <ItemBox
      as="li"
      flexRow
      centerY
      gap={2}
      data-keep-selection
      tone={card.tone}
      isMovable={isMovable}
      isSelected={isSelected}
      {...dragProps}
    >
      <KindStripe kind={card.kind} />
      <ItemButton flexRow centerY wrap fit gap={3} isMovable={isMovable || !card.code} {...pressProps}>
        <Typography variant="label">{card.name}</Typography>
        <Typography variant="caption" color="muted">
          {[card.code, `${card.hours} h`].filter(Boolean).join(' · ')}
        </Typography>
        <Chip>{card.groupName ?? KIND_LABEL[card.kind]}</Chip>
        {card.warnings.map((warning) => (
          <Chip key={warning} tone="warning">
            {warning}
          </Chip>
        ))}
      </ItemButton>
      <ViewContent flexRow centerY gap={2}>
        <Typography variant="label">{card.result}</Typography>
        {editableRecordId && (
          <Button
            variant="ghost"
            size="icon"
            aria-label={`Tirar ${card.code} do plano`}
            onClick={() => removeRecord(editableRecordId)}
          >
            <X />
          </Button>
        )}
      </ViewContent>
    </ItemBox>
  );
};
