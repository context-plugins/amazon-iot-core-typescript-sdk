import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { statusAwsIoTJobsApiSchema, type StatusAwsIoTJobsApi } from "./status-aws-io-tjobs-api.js";

export type DataJobsIotJobExecution = {
  /** The unique identifier you assigned to this job when it was created. */
  jobId?: string;
  /** The name of the thing that is executing the job. */
  thingName?: string;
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
  /** The time, in seconds since the epoch, when the job execution was enqueued. */
  queuedAt?: number;
  /** The time, in seconds since the epoch, when the job execution was started. */
  startedAt?: number;
  /** The time, in seconds since the epoch, when the job execution was last updated. */
  lastUpdatedAt?: number;
  /**
   * The estimated number of seconds that remain before the job execution status will be changed to
   * TIMED_OUT. The actual job execution timeout can occur up to 60 seconds later than the estimated
   * duration.
   */
  approximateSecondsBeforeTimedOut?: number;
  /**
   * The version of the job execution. Job execution versions are incremented each time they are
   * updated by a device.
   */
  versionNumber?: number;
  /**
   * A number that identifies a particular job execution on a particular device. It can be used
   * later in commands that return or update job execution information.
   */
  executionNumber?: number;
  /** The content of the job document. */
  jobDocument?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dataJobsIotJobExecutionSchema: Schema<DataJobsIotJobExecution> =
  s.object<DataJobsIotJobExecution>(
    {
      jobId: s.optional(s.string()),
      thingName: s.optional(s.string()),
      status: s.optional(s.lazy(() => statusAwsIoTJobsApiSchema)),
      statusDetails: s.optional(s.record(s.string(), s.string())),
      queuedAt: s.optional(s.int()),
      startedAt: s.optional(s.int()),
      lastUpdatedAt: s.optional(s.int()),
      approximateSecondsBeforeTimedOut: s.optional(s.int()),
      versionNumber: s.optional(s.int()),
      executionNumber: s.optional(s.int()),
      jobDocument: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
