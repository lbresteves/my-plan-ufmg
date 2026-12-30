import { subjectSchema, type ISubject } from '../types/course';

export interface ISubjectForm {
  code: string;
  name: string;
  hours: string;
  groupId: string;
  suggestedPeriod: string;
  prerequisites: string;
  arePrerequisitesUnknown: boolean;
  isExtension: boolean;
  isRepeatable: boolean;
  type: string;
}

export const toSubjectForm = (subject?: ISubject): ISubjectForm => ({
  code: subject?.code ?? '',
  name: subject?.name ?? '',
  hours: subject?.hours.toString() ?? '60',
  groupId: subject?.groupId ?? '',
  suggestedPeriod: subject?.suggestedPeriod?.toString() ?? '',
  prerequisites: subject?.prerequisites?.join(' ') ?? '',
  arePrerequisitesUnknown: subject?.prerequisites === null,
  isExtension: subject?.isExtension ?? false,
  isRepeatable: subject?.isRepeatable ?? false,
  type: subject?.type ?? 'disciplina',
});

export const fromSubjectForm = (form: ISubjectForm) =>
  subjectSchema.safeParse({
    code: form.code.trim().toUpperCase(),
    name: form.name.trim(),
    hours: form.hours ? Number(form.hours) : null,
    groupId: form.groupId || null,
    suggestedPeriod: form.suggestedPeriod ? Number(form.suggestedPeriod) : null,
    prerequisites: form.arePrerequisitesUnknown
      ? null
      : form.prerequisites
          .toUpperCase()
          .split(/[\s,;]+/)
          .filter(Boolean),
    isExtension: form.isExtension,
    isRepeatable: form.isRepeatable,
    type: form.type,
  });
