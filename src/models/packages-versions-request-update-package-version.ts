import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  actionAwsIoTVersionsApiSchema,
  type ActionAwsIoTVersionsApi,
} from "./action-aws-io-tversions-api.js";
import { packageVersionArtifactSchema, type PackageVersionArtifact } from "./package-version-artifact.js";

export type PackagesVersionsRequestUpdatePackageVersion = {
  /** The package version description. */
  description?: string;
  /**
   * Metadata that can be used to define a package version’s configuration. For example, the Amazon
   * S3 file location, configuration options that are being sent to the device or fleet. Note:
   * Attributes can be updated only when the package version is in a draft state. The combined size
   * of all the attributes on a package version is limited to 3KB.
   */
  attributes?: Record<string, string>;
  artifact?: PackageVersionArtifact;
  /**
   * The status that the package version should be assigned. For more information, see Package
   * version lifecycle.
   */
  action?: ActionAwsIoTVersionsApi;
  /**
   * The inline job document associated with a software package version used for a quick job
   * deployment.
   */
  recipe?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const packagesVersionsRequestUpdatePackageVersionSchema: Schema<PackagesVersionsRequestUpdatePackageVersion> =
  s.object<PackagesVersionsRequestUpdatePackageVersion>(
    {
      description: s.optional(s.string()),
      attributes: s.optional(s.record(s.string(), s.string())),
      artifact: s.optional(s.lazy(() => packageVersionArtifactSchema)),
      action: s.optional(s.lazy(() => actionAwsIoTVersionsApiSchema)),
      recipe: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
