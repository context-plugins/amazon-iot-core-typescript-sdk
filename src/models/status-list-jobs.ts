import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const StatusListJobs = {
  InProgress: "IN_PROGRESS",
  Canceled: "CANCELED",
  Completed: "COMPLETED",
  DeletionInProgress: "DELETION_IN_PROGRESS",
  Scheduled: "SCHEDULED",
} as const;
export type StatusListJobs = (typeof StatusListJobs)[keyof typeof StatusListJobs] | (string & {});

export const statusListJobsSchema: EnumSchema<StatusListJobs> = s.enumOf<StatusListJobs>(StatusListJobs);
