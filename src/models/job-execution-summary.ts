import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusJobExecutionSummarySchema,
  type StatusJobExecutionSummary,
} from "./status-job-execution-summary.js";

export type JobExecutionSummary = {
  /** The status of the job execution. */
  status?: StatusJobExecutionSummary;
  /** The time, in seconds since the epoch, when the job execution was queued. */
  queuedAt?: Date;
  /** The time, in seconds since the epoch, when the job execution started. */
  startedAt?: Date;
  /** The time, in seconds since the epoch, when the job execution was last updated. */
  lastUpdatedAt?: Date;
  /**
   * A string (consisting of the digits "0" through "9") which identifies this particular job
   * execution on this particular device. It can be used later in commands which return or update
   * job execution information.
   */
  executionNumber?: number;
  /**
   * The number that indicates how many retry attempts have been completed for this job on this
   * device.
   */
  retryAttempt?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const jobExecutionSummarySchema: Schema<JobExecutionSummary> = s.object<JobExecutionSummary>(
  {
    status: s.optional(s.lazy(() => statusJobExecutionSummarySchema)),
    queuedAt: s.optional(s.dateTime()),
    startedAt: s.optional(s.dateTime()),
    lastUpdatedAt: s.optional(s.dateTime()),
    executionNumber: s.optional(s.int()),
    retryAttempt: s.optional(s.int()),
  },
  { additionalProperties: s.json() },
);
