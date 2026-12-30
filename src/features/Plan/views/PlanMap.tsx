import { Plus } from 'lucide-react';
import { useCourseData } from '@features/Course';
import { Card } from '@shared/components';
import { useArrows } from '../hooks/useArrows';
import { useDragRecord } from '../hooks/useDragRecord';
import type { IPlanCard, IPlanEdge, IPlanRow } from '../types/plan';
import { PlanArrows } from './PlanArrows';
import { PlanRow } from './PlanRow';
import { AddCardButton, MapContainer, RowBox, RowCards } from './styles/PlanMap.styled';
import { SubjectCard } from './SubjectCard';

interface IPlanMapProps {
  rows: IPlanRow[];
  edges: IPlanEdge[];
  selectedKey: string | null;
  path: Set<string> | null;
  onSelect: (card: IPlanCard) => void;
  onAdd: (semester: string) => void;
}

export const PlanMap = ({ rows, edges, selectedKey, path, onSelect, onAdd }: IPlanMapProps) => {
  const { preferences } = useCourseData();
  const { containerRef, arrows } = useArrows(edges);
  const { overSemester, getDrop, getCardProps, getRowProps } = useDragRecord();

  return (
    <Card className="p-0">
      <MapContainer ref={containerRef}>
        <PlanArrows arrows={arrows} path={path} areAlwaysVisible={preferences.areArrowsAlwaysVisible} />
        {rows.map((row) => {
          const { state, problem } = getDrop(row.key);
          return (
            <RowBox
              key={row.key}
              as="section"
              gap={3}
              drop={state}
              isOver={overSemester === row.key}
              {...getRowProps(row.key)}
            >
              <PlanRow row={row} dropProblem={problem}>
                <RowCards flexRow wrap fit gap={3}>
                  {row.cards.map((card) => (
                    <SubjectCard
                      key={card.key}
                      card={card}
                      isSelected={card.key === selectedKey}
                      isFaded={!!path && !path.has(card.code ?? '')}
                      onSelect={() => onSelect(card)}
                      dragProps={getCardProps(card.editableRecordId)}
                    />
                  ))}
                  {row.canAdd && (
                    <AddCardButton
                      flexRow
                      centerX
                      centerY
                      aria-label={`Adicionar matéria em ${row.title}`}
                      onPress={() => onAdd(row.key)}
                    >
                      <Plus />
                    </AddCardButton>
                  )}
                </RowCards>
              </PlanRow>
            </RowBox>
          );
        })}
      </MapContainer>
    </Card>
  );
};
