import { useState } from 'react';
import { CalendarPlus } from 'lucide-react';
import { nextSemester, useCourseData, useCourseStore } from '@features/Course';
import { Button, Card, Tabs, Typography, ViewContent } from '@shared/components';
import { usePlan } from '../hooks/usePlan';
import { useSelection } from '../hooks/useSelection';
import type { TPlanDialog, TPlanTab, TPlanView } from '../types/plan';
import { PLAN_DESCRIPTION, PLAN_TABS, PLAN_VIEWS } from '../utils/constants';
import { PlanDialogs } from './PlanDialogs';
import { PlanLegend } from './PlanLegend';
import { PlanList } from './PlanList';
import { PlanMap } from './PlanMap';
import { SelectionBar } from './SelectionBar';

export const PlanScreen = () => {
  const { course, records } = useCourseData();
  const update = useCourseStore((state) => state.update);
  const [tab, setTab] = useState<TPlanTab>('mine');
  const [view, setView] = useState<TPlanView>('map');
  const [dialog, setDialog] = useState<TPlanDialog>(null);
  const { rows, edges } = usePlan(tab);
  const { selected, path, select, clear } = useSelection();

  const openAdd = (semester: string) => setDialog({ type: 'add', semester });
  // The card may be gone by now: moved to the other tab, removed or undone
  const selectedCard = rows.flatMap((row) => row.cards).find((card) => card.key === selected?.key);
  const selectedKey = selectedCard?.key ?? null;
  const selectedCode = selectedCard?.code;

  const handleTab = (value: TPlanTab) => {
    clear();
    setTab(value);
  };

  return (
    <ViewContent gap={4}>
      <ViewContent flexRow wrap centerY justify="between" gap={4}>
        <ViewContent gap={1}>
          <Typography variant="title">{course.name}</Typography>
          <Typography color="muted">{PLAN_DESCRIPTION[tab]}</Typography>
        </ViewContent>
        <ViewContent flexRow wrap gap={3}>
          <Tabs label="Plano" tabs={PLAN_TABS} value={tab} onChange={handleTab} />
          <Tabs label="Visualização" tabs={PLAN_VIEWS} value={view} onChange={setView} />
        </ViewContent>
      </ViewContent>
      {tab === 'mine' && !records.length && (
        <Card>
          <Typography>
            Seu plano está vazio. Em Configurações, aba Dados, baixe a planilha modelo, preencha e importe. Ou adicione
            as matérias aqui mesmo.
          </Typography>
        </Card>
      )}
      <PlanLegend tab={tab} />
      {view === 'map' ? (
        <PlanMap
          key={tab}
          rows={rows}
          edges={edges}
          selectedKey={selectedKey}
          path={selectedCard ? path : null}
          onSelect={select}
          onAdd={openAdd}
        />
      ) : (
        <PlanList rows={rows} selectedKey={selectedKey} onSelect={select} onAdd={openAdd} />
      )}
      {tab === 'mine' && (
        <Button
          variant="outline"
          className="w-fit"
          onClick={() => update({ lastSemester: nextSemester(rows.at(-1)!.key) })}
        >
          <CalendarPlus /> Adicionar semestre
        </Button>
      )}
      {selectedCode && (
        <SelectionBar code={selectedCode} onOpenDetails={() => setDialog({ type: 'details', code: selectedCode })} />
      )}
      <PlanDialogs dialog={dialog} onChange={setDialog} />
    </ViewContent>
  );
};
