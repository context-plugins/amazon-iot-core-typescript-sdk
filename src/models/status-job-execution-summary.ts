import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the job execution. */
export const StatusJobExecutionSummary = {
  Queued: "QUEUED",
  InProgress: "IN_PROGRESS",
  Succeeded: "SUCCEEDED",
  Failed: "FAILED",
  TimedOut: "TIMED_OUT",
  Rejected: "REJECTED",
  Removed: "REMOVED",
  Canceled: "CANCELED",
} as const;
export type StatusJobExecutionSummary =
  | (typeof StatusJobExecutionSummary)[keyof typeof StatusJobExecutionSummary]
  | (string & {});

export const statusJobExecutionSummarySchema: EnumSchema<StatusJobExecutionSummary> =
  s.enumOf<StatusJobExecutionSummary>(StatusJobExecutionSummary);
