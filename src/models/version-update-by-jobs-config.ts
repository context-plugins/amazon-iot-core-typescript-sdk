import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type VersionUpdateByJobsConfig = {
  /** Indicates whether the Job is enabled or not. */
  enabled?: boolean;
  /**
   * The Amazon Resource Name (ARN) of the role that grants permission to the IoT jobs service to
   * update the reserved named shadow when the job successfully completes.
   */
  roleArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const versionUpdateByJobsConfigSchema: Schema<VersionUpdateByJobsConfig> =
  s.object<VersionUpdateByJobsConfig>(
    {
      enabled: s.optional(s.boolean()),
      roleArn: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
