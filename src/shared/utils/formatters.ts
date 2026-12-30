const number = new Intl.NumberFormat('pt-BR', { maximumFractionDigits: 1 });

export const formatNumber = (value: number) => number.format(value);
export const formatPercent = (value: number) => `${number.format(value)}%`;
