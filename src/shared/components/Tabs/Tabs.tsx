import { TabButton, TabsContainer } from './Tabs.styled';

export interface ITabsProps<T extends string> {
  label: string;
  tabs: readonly { value: T; label: string }[];
  value: T;
  onChange: (value: T) => void;
}

export const Tabs = <T extends string>({ label, tabs, value, onChange }: ITabsProps<T>) => (
  <TabsContainer flexRow wrap role="group" aria-label={label}>
    {tabs.map((tab) => (
      <TabButton
        key={tab.value}
        aria-pressed={tab.value === value}
        isActive={tab.value === value}
        onPress={() => onChange(tab.value)}
      >
        {tab.label}
      </TabButton>
    ))}
  </TabsContainer>
);
