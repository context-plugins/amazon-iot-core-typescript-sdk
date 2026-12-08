import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { statusJobSummarySchema, type StatusJobSummary } from "./status-job-summary.js";
import {
  targetSelectionVariantZqvbmzSchema,
  type TargetSelectionVariantZqvbmz,
} from "./target-selection-variant-zqvbmz.js";

export type JobSummary = {
  /** The job ARN. */
  jobArn?: string;
  /** The unique identifier you assigned to this job when it was created. */
  jobId?: string;
  /** The ID of the thing group. */
  thingGroupId?: string;
  /**
   * Specifies whether the job will continue to run (CONTINUOUS), or will be complete after all
   * those things specified as targets have completed the job (SNAPSHOT). If continuous, the job may
   * also be run on a thing when a change is detected in a target. For example, a job will run on a
   * thing when the thing is added to a target group, even after the job was completed by all things
   * originally in the group. We recommend that you use continuous jobs instead of snapshot jobs for
   * dynamic thing group targets. By using continuous jobs, devices that join the group receive the
   * job execution even after the jo
   */
  targetSelection?: TargetSelectionVariantZqvbmz;
  /** The job summary status. */
  status?: StatusJobSummary;
  /** The time, in seconds since the epoch, when the job was created. */
  createdAt?: Date;
  /** The time, in seconds since the epoch, when the job was last updated. */
  lastUpdatedAt?: Date;
  /** The time, in seconds since the epoch, when the job completed. */
  completedAt?: Date;
  /**
   * Indicates whether a job is concurrent. Will be true when a job is rolling out new job
   * executions or canceling previously created executions, otherwise false.
   */
  isConcurrent?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const jobSummarySchema: Schema<JobSummary> = s.object<JobSummary>(
  {
    jobArn: s.optional(s.string()),
    jobId: s.optional(s.string()),
    thingGroupId: s.optional(s.string()),
    targetSelection: s.optional(s.lazy(() => targetSelectionVariantZqvbmzSchema)),
    status: s.optional(s.lazy(() => statusJobSummarySchema)),
    createdAt: s.optional(s.dateTime()),
    lastUpdatedAt: s.optional(s.dateTime()),
    completedAt: s.optional(s.dateTime()),
    isConcurrent: s.optional(s.boolean()),
  },
  { additionalProperties: s.json() },
);
