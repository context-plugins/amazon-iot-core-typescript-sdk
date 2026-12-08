import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The status of the job execution. Can be one of: "QUEUED", "IN_PROGRESS", "FAILED", "SUCCESS",
 * "CANCELED", "TIMED_OUT", "REJECTED", or "REMOVED".
 */
export const StatusAwsIoTJobsApi = {
  Queued: "QUEUED",
  InProgress: "IN_PROGRESS",
  Succeeded: "SUCCEEDED",
  Failed: "FAILED",
  TimedOut: "TIMED_OUT",
  Rejected: "REJECTED",
  Removed: "REMOVED",
  Canceled: "CANCELED",
} as const;
export type StatusAwsIoTJobsApi =
  | (typeof StatusAwsIoTJobsApi)[keyof typeof StatusAwsIoTJobsApi]
  | (string & {});

export const statusAwsIoTJobsApiSchema: EnumSchema<StatusAwsIoTJobsApi> =
  s.enumOf<StatusAwsIoTJobsApi>(StatusAwsIoTJobsApi);
