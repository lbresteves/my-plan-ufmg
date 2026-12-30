import { SECTION_KIND_LABEL, type ICourse, type IOffering, type ISubject } from '@features/Course';

interface ISummarySource {
  available: IOffering[];
  chosen: IOffering[];
  planned: Set<string>;
  course: ICourse;
  subjects: Map<string, ISubject>;
}

const getHoursWarning = (hours: number, { minSemesterHours, maxSemesterHours }: ICourse) => {
  if (hours > maxSemesterHours) return 'Passa do limite';
  return hours > 0 && hours < minSemesterHours ? 'Abaixo do mínimo' : null;
};

/** Subjects that also have, for instance, practice sections with none chosen. */
const getOtherKinds = (chosenCodes: string[], { available, chosen }: ISummarySource) =>
  chosenCodes.flatMap((code) => {
    const chosenKinds = new Set(chosen.filter((item) => item.code === code).map((item) => item.kind));
    const kinds = new Set(available.filter((item) => item.code === code && !item.topic).map((item) => item.kind));
    return [...kinds]
      .filter((kind) => !chosenKinds.has(kind))
      .map(
        (kind) => `${code} também tem turma ${SECTION_KIND_LABEL[kind].toLowerCase()}. Confira se precisa das duas.`,
      );
  });

export const getSummary = (source: ISummarySource) => {
  const { available, chosen, planned, course, subjects } = source;
  const chosenCodes = [...new Set(chosen.map((item) => item.code))];
  const offeredCodes = new Set(available.map((item) => item.code));

  // Topics subjects count once per topic; theory and practice of the same subject count once together
  const taken = new Set(chosen.map((item) => `${item.code}|${item.topic}`));
  const hours = [...taken].reduce((sum, key) => sum + (subjects.get(key.split('|')[0]!)?.hours ?? 0), 0);

  return {
    hours,
    hoursWarning: getHoursWarning(hours, course),
    pending: [...planned].filter((code) => offeredCodes.has(code) && !chosenCodes.includes(code)),
    notOffered: [...planned].filter((code) => !offeredCodes.has(code)),
    otherKinds: getOtherKinds(chosenCodes, source),
  };
};
