import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  jobExecutionStatusDetailsSchema,
  type JobExecutionStatusDetails,
} from "./job-execution-status-details.js";
import { statusJobExecutionSchema, type StatusJobExecution } from "./status-job-execution.js";

export type JobExecution = {
  /** The unique identifier you assigned to the job when it was created. */
  jobId?: string;
  /**
   * The status of the job execution (IN_PROGRESS, QUEUED, FAILED, SUCCEEDED, TIMED_OUT, CANCELED,
   * or REJECTED).
   */
  status?: StatusJobExecution;
  /**
   * Will be true if the job execution was canceled with the optional force parameter set to true.
   */
  forceCanceled?: boolean;
  statusDetails?: JobExecutionStatusDetails;
  /** The ARN of the thing on which the job execution is running. */
  thingArn?: string;
  /** The time, in seconds since the epoch, when the job execution was queued. */
  queuedAt?: Date;
  /** The time, in seconds since the epoch, when the job execution started. */
  startedAt?: Date;
  /** The time, in seconds since the epoch, when the job execution was last updated. */
  lastUpdatedAt?: Date;
  /**
   * A string (consisting of the digits "0" through "9") which identifies this particular job
   * execution on this particular device. It can be used in commands which return or update job
   * execution information.
   */
  executionNumber?: number;
  /**
   * The version of the job execution. Job execution versions are incremented each time they are
   * updated by a device.
   */
  versionNumber?: number;
  /**
   * The estimated number of seconds that remain before the job execution status will be changed to
   * TIMED_OUT. The timeout interval can be anywhere between 1 minute and 7 days (1 to 10080
   * minutes). The actual job execution timeout can occur up to 60 seconds later than the estimated
   * duration. This value will not be included if the job execution has reached a terminal status.
   */
  approximateSecondsBeforeTimedOut?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const jobExecutionSchema: Schema<JobExecution> = s.object<JobExecution>(
  {
    jobId: s.optional(s.string()),
    status: s.optional(s.lazy(() => statusJobExecutionSchema)),
    forceCanceled: s.optional(s.boolean()),
    statusDetails: s.optional(s.lazy(() => jobExecutionStatusDetailsSchema)),
    thingArn: s.optional(s.string()),
    queuedAt: s.optional(s.dateTime()),
    startedAt: s.optional(s.dateTime()),
    lastUpdatedAt: s.optional(s.dateTime()),
    executionNumber: s.optional(s.int()),
    versionNumber: s.optional(s.int()),
    approximateSecondsBeforeTimedOut: s.optional(s.int()),
  },
  { additionalProperties: s.json() },
);
