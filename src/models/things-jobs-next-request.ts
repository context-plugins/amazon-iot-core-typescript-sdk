import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ThingsJobsNextRequest = {
  /**
   * A collection of name/value pairs that describe the status of the job execution. If not
   * specified, the statusDetails are unchanged. The maximum length of the value in the name/value
   * pair is 1,024 characters.
   */
  statusDetails?: Record<string, string>;
  /**
   * Specifies the amount of time this device has to finish execution of this job. If the job
   * execution status is not set to a terminal state before this timer expires, or before the timer
   * is reset (by calling UpdateJobExecution, setting the status to IN_PROGRESS, and specifying a
   * new timeout value in field stepTimeoutInMinutes) the job execution status will be automatically
   * set to TIMED_OUT. Note that setting the step timeout has no effect on the in progress timeout
   * that may have been specified when the job was created (CreateJob using field timeoutConfig).
   * Valid values for this parameter range fr
   */
  stepTimeoutInMinutes?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const thingsJobsNextRequestSchema: Schema<ThingsJobsNextRequest> = s.object<ThingsJobsNextRequest>(
  {
    statusDetails: s.optional(s.record(s.string(), s.string())),
    stepTimeoutInMinutes: s.optional(s.int()),
  },
  { additionalProperties: s.json() },
);
