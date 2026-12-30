import { DAYS, type IMeeting, type IOffering } from '@features/Course';
import type { IBlock, IConflict } from '../types/schedule';

const DEFAULT_HOURS = { first: 7, last: 23 };

export const toMinutes = (time: string) => {
  const [hours, minutes] = time.split(':').map(Number) as [number, number];
  return hours * 60 + minutes;
};

const overlaps = (a: IMeeting, b: IMeeting) =>
  a.day === b.day && toMinutes(a.start) < toMinutes(b.end) && toMinutes(b.start) < toMinutes(a.end);

export const hasConflict = (a: IOffering, b: IOffering) =>
  a.meetings.some((meeting) => b.meetings.some((other) => overlaps(meeting, other)));

/** Hours shown in the panel: enough for every section of the semester. */
export const getHourRange = (offerings: IOffering[]) => {
  const meetings = offerings.flatMap((offering) => offering.meetings);
  return {
    first: Math.min(DEFAULT_HOURS.first, ...meetings.map((item) => Math.floor(toMinutes(item.start) / 60))),
    last: Math.max(DEFAULT_HOURS.last, ...meetings.map((item) => Math.ceil(toMinutes(item.end) / 60))),
  };
};

/** A section takes the place of another one of the same subject, kind and topic. */
export const isSameChoice = (a: IOffering, b: IOffering) =>
  a.code === b.code && a.kind === b.kind && a.topic === b.topic;

export const withOffering = (chosen: IOffering[], offering: IOffering) => [
  ...chosen.filter((item) => !isSameChoice(item, offering)),
  offering,
];

export const getConflicts = (offerings: IOffering[]): IConflict[] =>
  offerings.flatMap((a, index) =>
    offerings.slice(index + 1).flatMap((b) => {
      const days = DAYS.filter((day) =>
        a.meetings.some((meeting) => meeting.day === day && b.meetings.some((other) => overlaps(meeting, other))),
      );
      if (!days.length) return [];
      return {
        id: `${a.id}-${b.id}`,
        text: `${a.code} ${a.section} bate com ${b.code} ${b.section} (${days.join(', ')})`,
      };
    }),
  );

type TLanedBlock = Omit<IBlock, 'laneCount'>;

/** Gives each overlapping block its own lane, side by side. */
const toLanes = (blocks: TLanedBlock[]): IBlock[] => {
  const clusters: TLanedBlock[][] = [];
  let clusterEnd = 0;

  [...blocks]
    .sort((a, b) => a.meeting.start.localeCompare(b.meeting.start))
    .forEach((block) => {
      const start = toMinutes(block.meeting.start);
      if (!clusters.length || start >= clusterEnd) {
        clusters.push([]);
        clusterEnd = 0;
      }
      const cluster = clusters.at(-1)!;
      const busy = new Set(cluster.filter((item) => overlaps(item.meeting, block.meeting)).map((item) => item.lane));
      let lane = 0;
      while (busy.has(lane)) lane += 1;
      cluster.push({ ...block, lane });
      clusterEnd = Math.max(clusterEnd, toMinutes(block.meeting.end));
    });

  return clusters.flatMap((cluster) => {
    const laneCount = Math.max(...cluster.map((block) => block.lane)) + 1;
    return cluster.map((block) => ({ ...block, laneCount }));
  });
};

export const buildBlocks = (offerings: IOffering[], previewId: string | undefined) => {
  const meetings = offerings.flatMap((offering) => offering.meetings.map((meeting) => ({ offering, meeting })));

  return DAYS.map((day) => ({
    day,
    blocks: toLanes(
      meetings
        .filter(({ meeting }) => meeting.day === day)
        .map(({ offering, meeting }) => ({
          id: `${offering.id}-${meeting.day}-${meeting.start}`,
          offering,
          meeting,
          isPreview: offering.id === previewId,
          isConflict: meetings.some((other) => other.offering.id !== offering.id && overlaps(other.meeting, meeting)),
          lane: 0,
        })),
    ),
  }));
};
