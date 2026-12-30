import { TriangleAlert, X } from 'lucide-react';
import { KindStripe, removeRecord } from '@features/Course';
import { Typography, ViewContent } from '@shared/components';
import { toPressProps } from '@shared/utils';
import type { TCardDragProps } from '../hooks/useDragRecord';
import type { IPlanCard } from '../types/plan';
import { CardBox, CardFooter, GroupName, RemoveButton, SubjectName, WarningIcon } from './styles/SubjectCard.styled';

interface ISubjectCardProps {
  card: IPlanCard;
  isSelected: boolean;
  isFaded: boolean;
  onSelect: () => void;
  dragProps: TCardDragProps;
}

export const SubjectCard = ({ card, isSelected, isFaded, onSelect, dragProps }: ISubjectCardProps) => {
  const { editableRecordId } = card;
  const interactionProps = card.code ? { ...toPressProps(onSelect), 'aria-pressed': isSelected } : {};

  return (
    <CardBox
      gap={1}
      data-card-key={card.key}
      data-keep-selection
      title={[card.name, ...card.warnings].join('\n')}
      tone={card.tone}
      isMovable={!!editableRecordId}
      isSelected={isSelected}
      isFaded={isFaded}
      isSlot={!card.code}
      {...interactionProps}
      {...dragProps}
    >
      <KindStripe kind={card.kind} />
      <ViewContent flexRow centerY justify="between">
        <Typography variant="caption" color="muted">
          {card.code ? `${card.code} · ${card.hours} h` : `${card.hours} h`}
        </Typography>
        {card.warnings.length > 0 && (
          <WarningIcon role="img" aria-label={card.warnings.join('. ')}>
            <TriangleAlert />
          </WarningIcon>
        )}
      </ViewContent>
      <SubjectName variant="caption">{card.name}</SubjectName>
      <CardFooter flexRow justify="between" gap={1}>
        <GroupName variant="caption" color="muted">
          {card.groupName}
        </GroupName>
        <Typography variant="caption" className="font-semibold">
          {card.result}
        </Typography>
      </CardFooter>
      {editableRecordId && (
        <RemoveButton
          flexRow
          centerX
          centerY
          aria-label={`Tirar ${card.code} do plano`}
          onPress={(event) => {
            event.stopPropagation();
            removeRecord(editableRecordId);
          }}
        >
          <X />
        </RemoveButton>
      )}
    </CardBox>
  );
};
