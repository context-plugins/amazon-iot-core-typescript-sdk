import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { statusAwsIoTJobsApiSchema, type StatusAwsIoTJobsApi } from "./status-aws-io-tjobs-api.js";

export type JobExecutionState = {
  /**
   * The status of the job execution. Can be one of: "QUEUED", "IN_PROGRESS", "FAILED", "SUCCESS",
   * "CANCELED", "TIMED_OUT", "REJECTED", or "REMOVED".
   */
  status?: StatusAwsIoTJobsApi;
  /**
   * A collection of name/value pairs that describe the status of the job execution. The maximum
   * length of the value in the name/value pair is 1,024 characters.
   */
  statusDetails?: Record<string, string>;
  /**
   * The version of the job execution. Job execution versions are incremented each time they are
   * updated by a device.
   */
  versionNumber?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const jobExecutionStateSchema: Schema<JobExecutionState> = s.object<JobExecutionState>(
  {
    status: s.optional(s.lazy(() => statusAwsIoTJobsApiSchema)),
    statusDetails: s.optional(s.record(s.string(), s.string())),
    versionNumber: s.optional(s.int()),
  },
  { additionalProperties: s.json() },
);
