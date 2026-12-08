import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { awsJobAbortConfigSchema, type AwsJobAbortConfig } from "./aws-job-abort-config.js";
import {
  awsJobExecutionsRolloutConfigSchema,
  type AwsJobExecutionsRolloutConfig,
} from "./aws-job-executions-rollout-config.js";
import {
  awsJobPresignedUrlConfigSchema,
  type AwsJobPresignedUrlConfig,
} from "./aws-job-presigned-url-config.js";
import { awsJobTimeoutConfigSchema, type AwsJobTimeoutConfig } from "./aws-job-timeout-config.js";
import { otaUpdateFileSchema, type OtaUpdateFile } from "./ota-update-file.js";
import { protocolSchema, type Protocol } from "./protocol.js";
import { tagSchema, type Tag } from "./tag.js";
import {
  targetSelectionOtaUpdatesRequestSchema,
  type TargetSelectionOtaUpdatesRequest,
} from "./target-selection-ota-updates-request.js";

export type OtaUpdatesRequest = {
  /** The description of the OTA update. */
  description?: string;
  /** The devices targeted to receive OTA updates. */
  targets: string[];
  /**
   * The protocol used to transfer the OTA update image. Valid values are [HTTP], [MQTT], [HTTP,
   * MQTT]. When both HTTP and MQTT are specified, the target device can choose the protocol.
   */
  protocols?: Protocol[];
  /**
   * Specifies whether the update will continue to run (CONTINUOUS), or will be complete after all
   * the things specified as targets have completed the update (SNAPSHOT). If continuous, the update
   * may also be run on a thing when a change is detected in a target. For example, an update will
   * run on a thing when the thing is added to a target group, even after the update was completed
   * by all things originally in the group. Valid values: CONTINUOUS | SNAPSHOT.
   */
  targetSelection?: TargetSelectionOtaUpdatesRequest;
  awsJobExecutionsRolloutConfig?: AwsJobExecutionsRolloutConfig;
  awsJobPresignedUrlConfig?: AwsJobPresignedUrlConfig;
  awsJobAbortConfig?: AwsJobAbortConfig;
  awsJobTimeoutConfig?: AwsJobTimeoutConfig;
  /** The files to be streamed by the OTA update. */
  files: OtaUpdateFile[];
  /**
   * The IAM role that grants Amazon Web Services IoT Core access to the Amazon S3, IoT jobs and
   * Amazon Web Services Code Signing resources to create an OTA update job.
   */
  roleArn: string;
  /**
   * A list of additional OTA update parameters, which are name-value pairs. They won't be sent to
   * devices as a part of the Job document.
   */
  additionalParameters?: Record<string, string>;
  /** Metadata which can be used to manage updates. */
  tags?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const otaUpdatesRequestSchema: Schema<OtaUpdatesRequest> = s.object<OtaUpdatesRequest>(
  {
    description: s.optional(s.string()),
    targets: s.array(s.string()),
    protocols: s.optional(s.array(s.lazy(() => protocolSchema))),
    targetSelection: s.optional(s.lazy(() => targetSelectionOtaUpdatesRequestSchema)),
    awsJobExecutionsRolloutConfig: s.optional(s.lazy(() => awsJobExecutionsRolloutConfigSchema)),
    awsJobPresignedUrlConfig: s.optional(s.lazy(() => awsJobPresignedUrlConfigSchema)),
    awsJobAbortConfig: s.optional(s.lazy(() => awsJobAbortConfigSchema)),
    awsJobTimeoutConfig: s.optional(s.lazy(() => awsJobTimeoutConfigSchema)),
    files: s.array(s.lazy(() => otaUpdateFileSchema)),
    roleArn: s.string(),
    additionalParameters: s.optional(s.record(s.string(), s.string())),
    tags: s.optional(s.array(s.lazy(() => tagSchema))),
  },
  { additionalProperties: s.json() },
);
