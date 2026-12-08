import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The job summary status. */
export const StatusJobSummary = {
  InProgress: "IN_PROGRESS",
  Canceled: "CANCELED",
  Completed: "COMPLETED",
  DeletionInProgress: "DELETION_IN_PROGRESS",
  Scheduled: "SCHEDULED",
} as const;
export type StatusJobSummary = (typeof StatusJobSummary)[keyof typeof StatusJobSummary] | (string & {});

export const statusJobSummarySchema: EnumSchema<StatusJobSummary> =
  s.enumOf<StatusJobSummary>(StatusJobSummary);
