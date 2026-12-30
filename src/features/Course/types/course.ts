import { z } from 'zod';

// Schemas instead of plain types: the same definition checks an imported backup

export const kindSchema = z.enum(['required', 'elective', 'extra', 'humanities']);
export const statusSchema = z.enum(['passed', 'failed', 'exempt', 'withdrawn', 'ongoing', 'planned']);
export const sectionKindSchema = z.enum(['theory', 'practice', 'mixed']);
export const daySchema = z.enum(['Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb']);
const colorSchema = z.string().regex(/^#[0-9a-f]{6}$/i);
const semesterSchema = z.string().regex(/^\d{4}\/[12]$/);
const timeSchema = z.string().regex(/^\d{2}:\d{2}$/);

export const courseSchema = z.object({
  name: z.string(),
  institution: z.string(),
  curriculum: z.string(),
  track: z.string(),
  totalHours: z.number().positive(),
  standardSemesters: z.number(),
  maxSemesters: z.number(),
  minSemesterHours: z.number(),
  maxSemesterHours: z.number(),
  minExtensionHours: z.number(),
  passingGrade: z.number(),
  /** Groups that also share one limit, besides each one's own */
  sharedLimits: z.array(z.object({ groupIds: z.array(z.string()), hours: z.number() })),
});

export const groupSchema = z.object({
  id: z.string().min(1),
  name: z.string(),
  kind: kindSchema,
  minHours: z.number(),
  maxHours: z.number(),
});

export const subjectSchema = z.object({
  code: z.string().min(1),
  name: z.string(),
  hours: z.number(),
  /** null: extracurricular, counts for no group */
  groupId: z.string().nullable(),
  /** Semester of the course (1 to 12) in the ideal plan */
  suggestedPeriod: z.number().nullable(),
  /** null: unknown, which is different from having none */
  prerequisites: z.array(z.string()).nullable(),
  isExtension: z.boolean(),
  type: z.string(),
  /** Topics subjects can be taken more than once, with another topic */
  isRepeatable: z.boolean(),
});

/** One attempt at a subject: a failed one stays, and the next try is another record. */
export const recordSchema = z.object({
  id: z.string().min(1),
  semester: semesterSchema,
  code: z.string().min(1),
  status: statusSchema,
  grade: z.number().min(0).max(100).nullable(),
  /** Code of the subject this one was accepted as */
  equivalentTo: z.string().nullable(),
  note: z.string(),
});

/** Hours of a group in the ideal plan, with no specific subject */
export const idealSlotSchema = z.object({ period: z.number(), groupId: z.string(), hours: z.number() });

export const meetingSchema = z.object({ day: daySchema, start: timeSchema, end: timeSchema });

export const offeringSchema = z.object({
  id: z.string().min(1),
  semester: semesterSchema,
  code: z.string().min(1),
  section: z.string(),
  kind: sectionKindSchema,
  seats: z.number(),
  /** Empty: no fixed time (online or to be arranged) */
  meetings: z.array(meetingSchema),
  /** Courses the seats are for */
  courses: z.array(z.string()),
  topic: z.string(),
});

export const trailSchema = z.object({ id: z.string().min(1), name: z.string(), codes: z.array(z.string()) });

export const preferencesSchema = z.object({
  highGrade: z.number(),
  areArrowsAlwaysVisible: z.boolean(),
  colors: z.object({
    required: colorSchema,
    elective: colorSchema,
    extra: colorSchema,
    humanities: colorSchema,
    extracurricular: colorSchema,
    high: colorSchema,
    passed: colorSchema,
    failed: colorSchema,
    exempt: colorSchema,
    planned: colorSchema,
  }),
});

export const courseDataSchema = z.object({
  course: courseSchema,
  groups: z.array(groupSchema),
  subjects: z.array(subjectSchema),
  records: z.array(recordSchema),
  idealSlots: z.array(idealSlotSchema),
  offerings: z.array(offeringSchema),
  trails: z.array(trailSchema),
  /** Offering ids chosen for each semester's weekly schedule */
  schedules: z.record(z.string(), z.array(z.string())),
  /** Last semester shown in the plan, even when it is still empty */
  lastSemester: z.string().nullable(),
  preferences: preferencesSchema,
});

export type TKind = z.infer<typeof kindSchema>;
export type TStatus = z.infer<typeof statusSchema>;
export type TSectionKind = z.infer<typeof sectionKindSchema>;
export type TDay = z.infer<typeof daySchema>;
export type ICourse = z.infer<typeof courseSchema>;
export type IGroup = z.infer<typeof groupSchema>;
export type ISubject = z.infer<typeof subjectSchema>;
export type IRecord = z.infer<typeof recordSchema>;
export type IIdealSlot = z.infer<typeof idealSlotSchema>;
export type IMeeting = z.infer<typeof meetingSchema>;
export type IOffering = z.infer<typeof offeringSchema>;
export type ITrail = z.infer<typeof trailSchema>;
export type IPreferences = z.infer<typeof preferencesSchema>;
export type ICourseData = z.infer<typeof courseDataSchema>;
