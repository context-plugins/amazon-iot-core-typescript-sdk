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
import { tagSchema, type Tag } from "./tag.js";
import { timeoutConfigSchema, type TimeoutConfig } from "./timeout-config.js";

export type JobTemplatesRequest = {
  /** The ARN of the job to use as the basis for the job template. */
  jobArn?: string;
  /**
   * An S3 link, or S3 object URL, to the job document. The link is an Amazon S3 object URL and is
   * required if you don't specify a value for document. For example, --document-source
   * https://s3.region-code.amazonaws.com/example-firmware/device-firmware.1.0 For more information,
   * see Methods for accessing a bucket.
   */
  documentSource?: string;
  /** The job document. Required if you don't specify a value for documentSource. */
  document?: string;
  /** A description of the job document. */
  description: string;
  presignedUrlConfig?: PresignedUrlConfig;
  jobExecutionsRolloutConfig?: JobExecutionsRolloutConfig;
  abortConfig?: AbortConfig;
  timeoutConfig?: TimeoutConfig;
  /** Metadata that can be used to manage the job template. */
  tags?: Tag[];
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

export const jobTemplatesRequestSchema: Schema<JobTemplatesRequest> = s.object<JobTemplatesRequest>(
  {
    jobArn: s.optional(s.string()),
    documentSource: s.optional(s.string()),
    document: s.optional(s.string()),
    description: s.string(),
    presignedUrlConfig: s.optional(s.lazy(() => presignedUrlConfigSchema)),
    jobExecutionsRolloutConfig: s.optional(s.lazy(() => jobExecutionsRolloutConfigSchema)),
    abortConfig: s.optional(s.lazy(() => abortConfigSchema)),
    timeoutConfig: s.optional(s.lazy(() => timeoutConfigSchema)),
    tags: s.optional(s.array(s.lazy(() => tagSchema))),
    jobExecutionsRetryConfig: s.optional(s.lazy(() => jobExecutionsRetryConfigSchema)),
    maintenanceWindows: s.optional(s.array(s.lazy(() => maintenanceWindowSchema))),
    destinationPackageVersions: s.optional(s.array(s.string())),
  },
  { additionalProperties: s.json() },
);
