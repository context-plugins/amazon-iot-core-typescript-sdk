import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { packageVersionArtifactSchema, type PackageVersionArtifact } from "./package-version-artifact.js";

export type PackagesVersionsRequest = {
  /**
   * A summary of the package version being created. This can be used to outline the package's
   * contents or purpose.
   */
  description?: string;
  /**
   * Metadata that can be used to define a package version’s configuration. For example, the S3 file
   * location, configuration options that are being sent to the device or fleet. The combined size
   * of all the attributes on a package version is limited to 3KB.
   */
  attributes?: Record<string, string>;
  artifact?: PackageVersionArtifact;
  /**
   * The inline job document associated with a software package version used for a quick job
   * deployment.
   */
  recipe?: string;
  /** Metadata that can be used to manage the package version. */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const packagesVersionsRequestSchema: Schema<PackagesVersionsRequest> =
  s.object<PackagesVersionsRequest>(
    {
      description: s.optional(s.string()),
      attributes: s.optional(s.record(s.string(), s.string())),
      artifact: s.optional(s.lazy(() => packageVersionArtifactSchema)),
      recipe: s.optional(s.string()),
      tags: s.optional(s.record(s.string(), s.string())),
    },
    { additionalProperties: s.json() },
  );
