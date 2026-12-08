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
import { presignedUrlConfigSchema, type PresignedUrlConfig } from "./presigned-url-config.js";
import { schedulingConfigSchema, type SchedulingConfig } from "./scheduling-config.js";
import { tagSchema, type Tag } from "./tag.js";
import {
  targetSelectionVariantZqvbmzSchema,
  type TargetSelectionVariantZqvbmz,
} from "./target-selection-variant-zqvbmz.js";
import { timeoutConfigSchema, type TimeoutConfig } from "./timeout-config.js";

export type JobsRequest = {
  /** A list of things and thing groups to which the job should be sent. */
  targets: string[];
  /**
   * An S3 link, or S3 object URL, to the job document. The link is an Amazon S3 object URL and is
   * required if you don't specify a value for document. For example, --document-source
   * https://s3.region-code.amazonaws.com/example-firmware/device-firmware.1.0 For more information,
   * see Methods for accessing a bucket.
   */
  documentSource?: string;
  /** The job document. Required if you don't specify a value for documentSource. */
  document?: string;
  /** A short text description of the job. */
  description?: string;
  presignedUrlConfig?: PresignedUrlConfig;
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
  jobExecutionsRolloutConfig?: JobExecutionsRolloutConfig;
  abortConfig?: AbortConfig;
  timeoutConfig?: TimeoutConfig;
  /** Metadata which can be used to manage the job. */
  tags?: Tag[];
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
   * Parameters of an Amazon Web Services managed template that you can specify to create the job
   * document. documentParameters can only be used when creating jobs from Amazon Web Services
   * managed templates. This parameter can't be used with custom job templates or to create jobs
   * from them.
   */
  documentParameters?: Record<string, string>;
  schedulingConfig?: SchedulingConfig;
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

export const jobsRequestSchema: Schema<JobsRequest> = s.object<JobsRequest>(
  {
    targets: s.array(s.string()),
    documentSource: s.optional(s.string()),
    document: s.optional(s.string()),
    description: s.optional(s.string()),
    presignedUrlConfig: s.optional(s.lazy(() => presignedUrlConfigSchema)),
    targetSelection: s.optional(s.lazy(() => targetSelectionVariantZqvbmzSchema)),
    jobExecutionsRolloutConfig: s.optional(s.lazy(() => jobExecutionsRolloutConfigSchema)),
    abortConfig: s.optional(s.lazy(() => abortConfigSchema)),
    timeoutConfig: s.optional(s.lazy(() => timeoutConfigSchema)),
    tags: s.optional(s.array(s.lazy(() => tagSchema))),
    namespaceId: s.optional(s.string()),
    jobTemplateArn: s.optional(s.string()),
    jobExecutionsRetryConfig: s.optional(s.lazy(() => jobExecutionsRetryConfigSchema)),
    documentParameters: s.optional(s.record(s.string(), s.string())),
    schedulingConfig: s.optional(s.lazy(() => schedulingConfigSchema)),
    destinationPackageVersions: s.optional(s.array(s.string())),
  },
  { additionalProperties: s.json() },
);
