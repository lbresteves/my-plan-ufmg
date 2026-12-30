import type { IOffering, TDay } from '../types/course';

export const formatMeetings = ({ meetings }: IOffering) =>
  meetings.map(({ day, start, end }) => `${day} ${start}–${end}`).join(' · ') || 'Sem horário fixo';

/** Has a class on at least one of the days. No day chosen: everything passes. */
export const isOnDays = ({ meetings }: IOffering, days: TDay[]) =>
  !days.length || meetings.some((meeting) => days.includes(meeting.day));
