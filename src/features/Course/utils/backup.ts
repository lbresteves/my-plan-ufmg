import { z } from 'zod';
import { courseDataSchema, type ICourseData } from '../types/course';

const BACKUP_VERSION = 1;

const backupSchema = z.object({ version: z.literal(BACKUP_VERSION), data: courseDataSchema });

export const toBackup = (data: ICourseData) => JSON.stringify({ version: BACKUP_VERSION, data }, null, 2);

/** Throws when the file is not a backup of this app or has something wrong in it. */
export const parseBackup = (text: string): ICourseData => backupSchema.parse(JSON.parse(text)).data;
