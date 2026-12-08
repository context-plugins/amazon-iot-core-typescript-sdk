import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The new status for the job execution (IN_PROGRESS, FAILED, SUCCESS, or REJECTED). This must be
 * specified on every update.
 */
export const StatusThingsJobsRequest = {
  Queued: "QUEUED",
  InProgress: "IN_PROGRESS",
  Succeeded: "SUCCEEDED",
  Failed: "FAILED",
  TimedOut: "TIMED_OUT",
  Rejected: "REJECTED",
  Removed: "REMOVED",
  Canceled: "CANCELED",
} as const;
export type StatusThingsJobsRequest =
  | (typeof StatusThingsJobsRequest)[keyof typeof StatusThingsJobsRequest]
  | (string & {});

export const statusThingsJobsRequestSchema: EnumSchema<StatusThingsJobsRequest> =
  s.enumOf<StatusThingsJobsRequest>(StatusThingsJobsRequest);
