import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type JobProcessDetails = {
  /**
   * The target devices to which the job execution is being rolled out. This value will be null
   * after the job execution has finished rolling out to all the target devices.
   */
  processingTargets?: string[];
  /** The number of things that cancelled the job. */
  numberOfCanceledThings?: number;
  /** The number of things which successfully completed the job. */
  numberOfSucceededThings?: number;
  /** The number of things that failed executing the job. */
  numberOfFailedThings?: number;
  /** The number of things that rejected the job. */
  numberOfRejectedThings?: number;
  /** The number of things that are awaiting execution of the job. */
  numberOfQueuedThings?: number;
  /** The number of things currently executing the job. */
  numberOfInProgressThings?: number;
  /**
   * The number of things that are no longer scheduled to execute the job because they have been
   * deleted or have been removed from the group that was a target of the job.
   */
  numberOfRemovedThings?: number;
  /** The number of things whose job execution status is TIMED_OUT. */
  numberOfTimedOutThings?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const jobProcessDetailsSchema: Schema<JobProcessDetails> = s.object<JobProcessDetails>(
  {
    processingTargets: s.optional(s.array(s.string())),
    numberOfCanceledThings: s.optional(s.int()),
    numberOfSucceededThings: s.optional(s.int()),
    numberOfFailedThings: s.optional(s.int()),
    numberOfRejectedThings: s.optional(s.int()),
    numberOfQueuedThings: s.optional(s.int()),
    numberOfInProgressThings: s.optional(s.int()),
    numberOfRemovedThings: s.optional(s.int()),
    numberOfTimedOutThings: s.optional(s.int()),
  },
  { additionalProperties: s.json() },
);
