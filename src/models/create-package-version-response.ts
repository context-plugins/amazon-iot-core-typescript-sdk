import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusAwsIoTVersionsApiSchema,
  type StatusAwsIoTVersionsApi,
} from "./status-aws-io-tversions-api.js";

export type CreatePackageVersionResponse = {
  /** The Amazon Resource Name (ARN) for the package. */
  packageVersionArn?: string;
  /** The name of the associated software package. */
  packageName?: string;
  /** The name of the new package version. */
  versionName?: string;
  /** The package version description. */
  description?: string;
  /**
   * Metadata that were added to the package version that can be used to define a package version’s
   * configuration.
   */
  attributes?: Record<string, string>;
  /** The status of the package version. For more information, see Package version lifecycle. */
  status?: StatusAwsIoTVersionsApi;
  /** Error reason for a package version failure during creation or update. */
  errorReason?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createPackageVersionResponseSchema: Schema<CreatePackageVersionResponse> =
  s.object<CreatePackageVersionResponse>(
    {
      packageVersionArn: s.optional(s.string()),
      packageName: s.optional(s.string()),
      versionName: s.optional(s.string()),
      description: s.optional(s.string()),
      attributes: s.optional(s.record(s.string(), s.string())),
      status: s.optional(s.lazy(() => statusAwsIoTVersionsApiSchema)),
      errorReason: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
