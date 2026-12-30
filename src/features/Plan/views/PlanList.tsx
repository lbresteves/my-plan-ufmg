import { Plus } from 'lucide-react';
import { Button, Card, ViewContent } from '@shared/components';
import { useDragRecord } from '../hooks/useDragRecord';
import type { IPlanCard, IPlanRow } from '../types/plan';
import { PlanListItem } from './PlanListItem';
import { PlanRow } from './PlanRow';
import { ListRow } from './styles/PlanList.styled';

interface IPlanListProps {
  rows: IPlanRow[];
  selectedKey: string | null;
  onSelect: (card: IPlanCard) => void;
  onAdd: (semester: string) => void;
}

export const PlanList = ({ rows, selectedKey, onSelect, onAdd }: IPlanListProps) => {
  const { overSemester, getDrop, getCardProps, getRowProps } = useDragRecord();

  return (
    <Card className="gap-0 p-0">
      {rows.map((row) => {
        const { state, problem } = getDrop(row.key);
        return (
          <ListRow
            key={row.key}
            as="section"
            gap={3}
            drop={state}
            isOver={overSemester === row.key}
            {...getRowProps(row.key)}
          >
            <PlanRow row={row} dropProblem={problem}>
              <ViewContent as="ul" fit gap={2}>
                {row.cards.map((card) => (
                  <PlanListItem
                    key={card.key}
                    card={card}
                    isSelected={card.key === selectedKey}
                    onSelect={() => onSelect(card)}
                    dragProps={getCardProps(card.editableRecordId)}
                  />
                ))}
                {row.canAdd && (
                  <Button variant="outline" className="w-fit" onClick={() => onAdd(row.key)}>
                    <Plus /> Adicionar matéria
                  </Button>
                )}
              </ViewContent>
            </PlanRow>
          </ListRow>
        );
      })}
    </Card>
  );
};
