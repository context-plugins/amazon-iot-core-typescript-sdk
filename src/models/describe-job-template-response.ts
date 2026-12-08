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
import { maintenanceWindowSchema, type MaintenanceWindow } from "./maintenance-window.js";
import { presignedUrlConfigSchema, type PresignedUrlConfig } from "./presigned-url-config.js";
import { timeoutConfigSchema, type TimeoutConfig } from "./timeout-config.js";

export type DescribeJobTemplateResponse = {
  /** The ARN of the job template. */
  jobTemplateArn?: string;
  /** The unique identifier of the job template. */
  jobTemplateId?: string;
  /** A description of the job template. */
  description?: string;
  /** An S3 link to the job document. */
  documentSource?: string;
  /** The job document. */
  document?: string;
  /** The time, in seconds since the epoch, when the job template was created. */
  createdAt?: Date;
  presignedUrlConfig?: PresignedUrlConfig;
  jobExecutionsRolloutConfig?: JobExecutionsRolloutConfig;
  abortConfig?: AbortConfig;
  timeoutConfig?: TimeoutConfig;
  jobExecutionsRetryConfig?: JobExecutionsRetryConfig;
  /**
   * Allows you to configure an optional maintenance window for the rollout of a job document to all
   * devices in the target group for a job.
   */
  maintenanceWindows?: MaintenanceWindow[];
  /**
   * The package version Amazon Resource Names (ARNs) that are installed on the device when the job
   * successfully completes. The package version must be in either the Published or Deprecated state
   * when the job deploys. For more information, see Package version lifecycle. Note:The following
   * Length Constraints relates to a single ARN. Up to 25 package version ARNs are allowed.
   */
  destinationPackageVersions?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeJobTemplateResponseSchema: Schema<DescribeJobTemplateResponse> =
  s.object<DescribeJobTemplateResponse>(
    {
      jobTemplateArn: s.optional(s.string()),
      jobTemplateId: s.optional(s.string()),
      description: s.optional(s.string()),
      documentSource: s.optional(s.string()),
      document: s.optional(s.string()),
      createdAt: s.optional(s.dateTime()),
      presignedUrlConfig: s.optional(s.lazy(() => presignedUrlConfigSchema)),
      jobExecutionsRolloutConfig: s.optional(s.lazy(() => jobExecutionsRolloutConfigSchema)),
      abortConfig: s.optional(s.lazy(() => abortConfigSchema)),
      timeoutConfig: s.optional(s.lazy(() => timeoutConfigSchema)),
      jobExecutionsRetryConfig: s.optional(s.lazy(() => jobExecutionsRetryConfigSchema)),
      maintenanceWindows: s.optional(s.array(s.lazy(() => maintenanceWindowSchema))),
      destinationPackageVersions: s.optional(s.array(s.string())),
    },
    { additionalProperties: s.json() },
  );
