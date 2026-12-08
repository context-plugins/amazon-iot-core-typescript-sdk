import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PresignedUrlConfig = {
  /**
   * The ARN of an IAM role that grants permission to download files from the S3 bucket where the
   * job data/updates are stored. The role must also grant permission for IoT to download the files.
   * For information about addressing the confused deputy problem, see cross-service confused deputy
   * prevention in the Amazon Web Services IoT Core developer guide.
   */
  roleArn?: string;
  /**
   * How long (in seconds) pre-signed URLs are valid. Valid values are 60 - 3600, the default value
   * is 3600 seconds. Pre-signed URLs are generated when Jobs receives an MQTT request for the job
   * document.
   */
  expiresInSec?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const presignedUrlConfigSchema: Schema<PresignedUrlConfig> = s.object<PresignedUrlConfig>(
  {
    roleArn: s.optional(s.string()),
    expiresInSec: s.optional(s.int()),
  },
  { additionalProperties: s.json() },
);
