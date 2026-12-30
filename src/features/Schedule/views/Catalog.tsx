import { Search } from 'lucide-react';
import { DayFilter, KindStripe, useCourseData, useSubjectGroup, type IOffering } from '@features/Course';
import { Button, CheckboxField, Chip, Input, Select, Tabs, Typography } from '@shared/components';
import { useCatalog } from '../hooks/useCatalog';
import type { useSchedule } from '../hooks/useSchedule';
import { CATALOG_SCOPES } from '../utils/constants';
import { hasConflict, isSameChoice } from '../utils/timetable';
import { SectionCard } from './SectionCard';
import { CatalogCard, CatalogList, SubjectBox } from './styles/Catalog.styled';

export const Catalog = ({ schedule }: { schedule: ReturnType<typeof useSchedule> }) => {
  const { groups } = useCourseData();
  const groupOf = useSubjectGroup();
  const { chosen, toggle, startDrag, stopDrag } = schedule;
  const { items, filters, setFilter } = useCatalog(schedule);

  const groupOptions = [
    { value: '', label: 'Todos os grupos' },
    ...groups.map((group) => ({ value: group.id, label: group.name })),
  ];
  const isClashing = (offering: IOffering) =>
    chosen.some((item) => !isSameChoice(item, offering) && hasConflict(item, offering));

  return (
    <CatalogCard>
      <Tabs
        label="Matérias mostradas"
        tabs={CATALOG_SCOPES}
        value={filters.scope}
        onChange={(scope) => setFilter({ scope })}
      />
      <Input
        leftIcon={Search}
        aria-label="Buscar matéria ofertada"
        placeholder="Nome, código ou assunto"
        value={filters.search}
        onChange={(event) => setFilter({ search: event.target.value })}
      />
      <Select
        aria-label="Grupo"
        options={groupOptions}
        value={filters.groupId}
        onValueChange={(groupId) => setFilter({ groupId })}
      />
      <DayFilter days={filters.days} onChange={(days) => setFilter({ days })} />
      <CheckboxField
        label="Só turmas que cabem no horário"
        isChecked={filters.isFittingOnly}
        onChange={(isFittingOnly) => setFilter({ isFittingOnly })}
      />
      <CatalogList gap={3}>
        {items.map(({ code, subject, offerings, missing }) => {
          const { group, kind } = groupOf(subject);
          return (
            <SubjectBox key={code} as="section" gap={2}>
              <KindStripe kind={kind} />
              <Typography variant="label">{subject?.name ?? code}</Typography>
              <Typography variant="caption" color="muted">
                {code} · {subject?.hours} h · {group?.name}
              </Typography>
              {missing.length > 0 && <Chip tone="warning">Falta antes: {missing.join(', ')}</Chip>}
              {offerings.map((offering) => (
                <SectionCard
                  key={offering.id}
                  offering={offering}
                  isChosen={chosen.some((item) => item.id === offering.id)}
                  isConflict={isClashing(offering)}
                  onToggle={() => toggle(offering)}
                  onDragStart={() => startDrag(offering)}
                  onDragEnd={stopDrag}
                />
              ))}
            </SubjectBox>
          );
        })}
        {items.length === 0 && <Typography color="muted">Nenhuma turma com esses filtros.</Typography>}
        {items.length === 0 && filters.scope === 'plan' && (
          <Button variant="outline" onClick={() => setFilter({ scope: 'all' })}>
            Procurar em todas
          </Button>
        )}
      </CatalogList>
    </CatalogCard>
  );
};
