import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the job, one of IN_PROGRESS, CANCELED, DELETION_IN_PROGRESS or COMPLETED. */
export const StatusJob = {
  InProgress: "IN_PROGRESS",
  Canceled: "CANCELED",
  Completed: "COMPLETED",
  DeletionInProgress: "DELETION_IN_PROGRESS",
  Scheduled: "SCHEDULED",
} as const;
export type StatusJob = (typeof StatusJob)[keyof typeof StatusJob] | (string & {});

export const statusJobSchema: EnumSchema<StatusJob> = s.enumOf<StatusJob>(StatusJob);
