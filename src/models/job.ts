import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { abortConfigSchema, type AbortConfig } from "./abort-config.js";
import {
  jobExecutionsRetryConfigSchema,
  type JobExecutionsRetryConfig,
} from "./job-executions-retry-config.js";
import {
  jobExecutionsRolloutConfigSchema,
  type JobExecutionsRolloutConfig,
} from "./job-executions-rollout-config.js";
import { jobProcessDetailsSchema, type JobProcessDetails } from "./job-process-details.js";
import { presignedUrlConfigSchema, type PresignedUrlConfig } from "./presigned-url-config.js";
import { scheduledJobRolloutSchema, type ScheduledJobRollout } from "./scheduled-job-rollout.js";
import { schedulingConfigSchema, type SchedulingConfig } from "./scheduling-config.js";
import { statusJobSchema, type StatusJob } from "./status-job.js";
import { targetSelectionSchema, type TargetSelection } from "./target-selection.js";
import { timeoutConfigSchema, type TimeoutConfig } from "./timeout-config.js";

export type Job = {
  /** An ARN identifying the job with format "arn:aws:iot:region:account:job/jobId". */
  jobArn?: string;
  /** The unique identifier you assigned to this job when it was created. */
  jobId?: string;
  /**
   * Specifies whether the job will continue to run (CONTINUOUS), or will be complete after all
   * those things specified as targets have completed the job (SNAPSHOT). If continuous, the job may
   * also be run on a thing when a change is detected in a target. For example, a job will run on a
   * device when the thing representing the device is added to a target group, even after the job
   * was completed by all things originally in the group. We recommend that you use continuous jobs
   * instead of snapshot jobs for dynamic thing group targets. By using continuous jobs, devices
   * that join the group receive the job ex
   */
  targetSelection?: TargetSelection;
  /** The status of the job, one of IN_PROGRESS, CANCELED, DELETION_IN_PROGRESS or COMPLETED. */
  status?: StatusJob;
  /** Will be true if the job was canceled with the optional force parameter set to true. */
  forceCanceled?: boolean;
  /** If the job was updated, provides the reason code for the update. */
  reasonCode?: string;
  /** If the job was updated, describes the reason for the update. */
  comment?: string;
  /** A list of IoT things and thing groups to which the job should be sent. */
  targets?: string[];
  /** A short text description of the job. */
  description?: string;
  presignedUrlConfig?: PresignedUrlConfig;
  jobExecutionsRolloutConfig?: JobExecutionsRolloutConfig;
  abortConfig?: AbortConfig;
  /** The time, in seconds since the epoch, when the job was created. */
  createdAt?: Date;
  /** The time, in seconds since the epoch, when the job was last updated. */
  lastUpdatedAt?: Date;
  /** The time, in seconds since the epoch, when the job was completed. */
  completedAt?: Date;
  jobProcessDetails?: JobProcessDetails;
  timeoutConfig?: TimeoutConfig;
  /**
   * The namespace used to indicate that a job is a customer-managed job. When you specify a value
   * for this parameter, Amazon Web Services IoT Core sends jobs notifications to MQTT topics that
   * contain the value in the following format.
   * $aws/things/THING_NAME/jobs/JOB_ID/notify-namespace-NAMESPACE_ID/ The namespaceId feature is
   * only supported by IoT Greengrass at this time. For more information, see Setting up IoT
   * Greengrass core devices.
   */
  namespaceId?: string;
  /** The ARN of the job template used to create the job. */
  jobTemplateArn?: string;
  jobExecutionsRetryConfig?: JobExecutionsRetryConfig;
  /**
   * A key-value map that pairs the patterns that need to be replaced in a managed template job
   * document schema. You can use the description of each key as a guidance to specify the inputs
   * during runtime when creating a job. documentParameters can only be used when creating jobs from
   * Amazon Web Services managed templates. This parameter can't be used with custom job templates
   * or to create jobs from them.
   */
  documentParameters?: Record<string, string>;
  /**
   * Indicates whether a job is concurrent. Will be true when a job is rolling out new job
   * executions or canceling previously created executions, otherwise false.
   */
  isConcurrent?: boolean;
  schedulingConfig?: SchedulingConfig;
  /** Displays the next seven maintenance window occurrences and their start times. */
  scheduledJobRollouts?: ScheduledJobRollout[];
  /**
   * The package version Amazon Resource Names (ARNs) that are installed on the device when the job
   * successfully completes. The package version must be in either the Published or Deprecated state
   * when the job deploys. For more information, see Package version lifecycle.The package version
   * must be in either the Published or Deprecated state when the job deploys. For more information,
   * see Package version lifecycle. Note:The following Length Constraints relates to a single ARN.
   * Up to 25 package version ARNs are allowed.
   */
  destinationPackageVersions?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const jobSchema: Schema<Job> = s.object<Job>(
  {
    jobArn: s.optional(s.string()),
    jobId: s.optional(s.string()),
    targetSelection: s.optional(s.lazy(() => targetSelectionSchema)),
    status: s.optional(s.lazy(() => statusJobSchema)),
    forceCanceled: s.optional(s.boolean()),
    reasonCode: s.optional(s.string()),
    comment: s.optional(s.string()),
    targets: s.optional(s.array(s.string())),
    description: s.optional(s.string()),
    presignedUrlConfig: s.optional(s.lazy(() => presignedUrlConfigSchema)),
    jobExecutionsRolloutConfig: s.optional(s.lazy(() => jobExecutionsRolloutConfigSchema)),
    abortConfig: s.optional(s.lazy(() => abortConfigSchema)),
    createdAt: s.optional(s.dateTime()),
    lastUpdatedAt: s.optional(s.dateTime()),
    completedAt: s.optional(s.dateTime()),
    jobProcessDetails: s.optional(s.lazy(() => jobProcessDetailsSchema)),
    timeoutConfig: s.optional(s.lazy(() => timeoutConfigSchema)),
    namespaceId: s.optional(s.string()),
    jobTemplateArn: s.optional(s.string()),
    jobExecutionsRetryConfig: s.optional(s.lazy(() => jobExecutionsRetryConfigSchema)),
    documentParameters: s.optional(s.record(s.string(), s.string())),
    isConcurrent: s.optional(s.boolean()),
    schedulingConfig: s.optional(s.lazy(() => schedulingConfigSchema)),
    scheduledJobRollouts: s.optional(s.array(s.lazy(() => scheduledJobRolloutSchema))),
    destinationPackageVersions: s.optional(s.array(s.string())),
  },
  { additionalProperties: s.json() },
);
