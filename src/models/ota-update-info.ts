import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  awsJobExecutionsRolloutConfigSchema,
  type AwsJobExecutionsRolloutConfig,
} from "./aws-job-executions-rollout-config.js";
import {
  awsJobPresignedUrlConfigSchema,
  type AwsJobPresignedUrlConfig,
} from "./aws-job-presigned-url-config.js";
import { errorInfoSchema, type ErrorInfo } from "./error-info.js";
import { otaUpdateFileSchema, type OtaUpdateFile } from "./ota-update-file.js";
import {
  otaUpdateStatusOtaUpdateInfoSchema,
  type OtaUpdateStatusOtaUpdateInfo,
} from "./ota-update-status-ota-update-info.js";
import { protocolSchema, type Protocol } from "./protocol.js";
import {
  targetSelectionAwsIoTOtaUpdatesApiSchema,
  type TargetSelectionAwsIoTOtaUpdatesApi,
} from "./target-selection-aws-io-tota-updates-api.js";

export type OtaUpdateInfo = {
  /** The OTA update ID. */
  otaUpdateId?: string;
  /** The OTA update ARN. */
  otaUpdateArn?: string;
  /** The date when the OTA update was created. */
  creationDate?: Date;
  /** The date when the OTA update was last updated. */
  lastModifiedDate?: Date;
  /** A description of the OTA update. */
  description?: string;
  /** The targets of the OTA update. */
  targets?: string[];
  /**
   * The protocol used to transfer the OTA update image. Valid values are [HTTP], [MQTT], [HTTP,
   * MQTT]. When both HTTP and MQTT are specified, the target device can choose the protocol.
   */
  protocols?: Protocol[];
  awsJobExecutionsRolloutConfig?: AwsJobExecutionsRolloutConfig;
  awsJobPresignedUrlConfig?: AwsJobPresignedUrlConfig;
  /**
   * Specifies whether the OTA update will continue to run (CONTINUOUS), or will be complete after
   * all those things specified as targets have completed the OTA update (SNAPSHOT). If continuous,
   * the OTA update may also be run on a thing when a change is detected in a target. For example,
   * an OTA update will run on a thing when the thing is added to a target group, even after the OTA
   * update was completed by all things originally in the group.
   */
  targetSelection?: TargetSelectionAwsIoTOtaUpdatesApi;
  /** A list of files associated with the OTA update. */
  otaUpdateFiles?: OtaUpdateFile[];
  /** The status of the OTA update. */
  otaUpdateStatus?: OtaUpdateStatusOtaUpdateInfo;
  /** The IoT job ID associated with the OTA update. */
  awsIotJobId?: string;
  /** The IoT job ARN associated with the OTA update. */
  awsIotJobArn?: string;
  errorInfo?: ErrorInfo;
  /** A collection of name/value pairs */
  additionalParameters?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const otaUpdateInfoSchema: Schema<OtaUpdateInfo> = s.object<OtaUpdateInfo>(
  {
    otaUpdateId: s.optional(s.string()),
    otaUpdateArn: s.optional(s.string()),
    creationDate: s.optional(s.dateTime()),
    lastModifiedDate: s.optional(s.dateTime()),
    description: s.optional(s.string()),
    targets: s.optional(s.array(s.string())),
    protocols: s.optional(s.array(s.lazy(() => protocolSchema))),
    awsJobExecutionsRolloutConfig: s.optional(s.lazy(() => awsJobExecutionsRolloutConfigSchema)),
    awsJobPresignedUrlConfig: s.optional(s.lazy(() => awsJobPresignedUrlConfigSchema)),
    targetSelection: s.optional(s.lazy(() => targetSelectionAwsIoTOtaUpdatesApiSchema)),
    otaUpdateFiles: s.optional(s.array(s.lazy(() => otaUpdateFileSchema))),
    otaUpdateStatus: s.optional(s.lazy(() => otaUpdateStatusOtaUpdateInfoSchema)),
    awsIotJobId: s.optional(s.string()),
    awsIotJobArn: s.optional(s.string()),
    errorInfo: s.optional(s.lazy(() => errorInfoSchema)),
    additionalParameters: s.optional(s.record(s.string(), s.string())),
  },
  { additionalProperties: s.json() },
);
