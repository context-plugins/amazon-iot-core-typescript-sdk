import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The status of the job execution (IN_PROGRESS, QUEUED, FAILED, SUCCEEDED, TIMED_OUT, CANCELED, or
 * REJECTED).
 */
export const StatusJobExecution = {
  Queued: "QUEUED",
  InProgress: "IN_PROGRESS",
  Succeeded: "SUCCEEDED",
  Failed: "FAILED",
  TimedOut: "TIMED_OUT",
  Rejected: "REJECTED",
  Removed: "REMOVED",
  Canceled: "CANCELED",
} as const;
export type StatusJobExecution = (typeof StatusJobExecution)[keyof typeof StatusJobExecution] | (string & {});

export const statusJobExecutionSchema: EnumSchema<StatusJobExecution> =
  s.enumOf<StatusJobExecution>(StatusJobExecution);
