import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AwsJobPresignedUrlConfig = {
  /**
   * How long (in seconds) pre-signed URLs are valid. Valid values are 60 - 3600, the default value
   * is 1800 seconds. Pre-signed URLs are generated when a request for the job document is received.
   */
  expiresInSec?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const awsJobPresignedUrlConfigSchema: Schema<AwsJobPresignedUrlConfig> =
  s.object<AwsJobPresignedUrlConfig>(
    {
      expiresInSec: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
