import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  versionUpdateByJobsConfigSchema,
  type VersionUpdateByJobsConfig,
} from "./version-update-by-jobs-config.js";

export type GetPackageConfigurationResponse = {
  versionUpdateByJobsConfig?: VersionUpdateByJobsConfig;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getPackageConfigurationResponseSchema: Schema<GetPackageConfigurationResponse> =
  s.object<GetPackageConfigurationResponse>(
    {
      versionUpdateByJobsConfig: s.optional(s.lazy(() => versionUpdateByJobsConfigSchema)),
    },
    { additionalProperties: s.json() },
  );
