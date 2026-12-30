interface IHours {
  done: number;
  planned: number;
  required: number;
  excess?: number;
}

/** "60 h feitas + 60 h planejadas de 120 h · faltam 15 h" */
export const describeHours = ({ done, planned, required, excess = 0 }: IHours) => {
  const missing = required - done - planned;
  return [
    `${done} h feitas${planned > 0 ? ` + ${planned} h planejadas` : ''} de ${required} h`,
    missing > 0 && `faltam ${missing} h`,
    excess > 0 && `${excess} h a mais, que não contam`,
  ]
    .filter(Boolean)
    .join(' · ');
};
