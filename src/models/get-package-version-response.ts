import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { packageVersionArtifactSchema, type PackageVersionArtifact } from "./package-version-artifact.js";
import {
  sbomValidationStatusAwsIoTVersionsApiSchema,
  type SbomValidationStatusAwsIoTVersionsApi,
} from "./sbom-validation-status-aws-io-tversions-api.js";
import { sbomSchema, type Sbom } from "./sbom.js";
import {
  statusGetPackageVersionResponseSchema,
  type StatusGetPackageVersionResponse,
} from "./status-get-package-version-response.js";

export type GetPackageVersionResponse = {
  /** The ARN for the package version. */
  packageVersionArn?: string;
  /** The name of the software package. */
  packageName?: string;
  /** The name of the package version. */
  versionName?: string;
  /** The package version description. */
  description?: string;
  /**
   * Metadata that were added to the package version that can be used to define a package version’s
   * configuration.
   */
  attributes?: Record<string, string>;
  artifact?: PackageVersionArtifact;
  /**
   * The status associated to the package version. For more information, see Package version
   * lifecycle.
   */
  status?: StatusGetPackageVersionResponse;
  /** Error reason for a package version failure during creation or update. */
  errorReason?: string;
  /** The date when the package version was created. */
  creationDate?: Date;
  /** The date when the package version was last updated. */
  lastModifiedDate?: Date;
  sbom?: Sbom;
  /**
   * The status of the validation for a new software bill of materials added to a software package
   * version.
   */
  sbomValidationStatus?: SbomValidationStatusAwsIoTVersionsApi;
  /**
   * The inline job document associated with a software package version used for a quick job
   * deployment.
   */
  recipe?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getPackageVersionResponseSchema: Schema<GetPackageVersionResponse> =
  s.object<GetPackageVersionResponse>(
    {
      packageVersionArn: s.optional(s.string()),
      packageName: s.optional(s.string()),
      versionName: s.optional(s.string()),
      description: s.optional(s.string()),
      attributes: s.optional(s.record(s.string(), s.string())),
      artifact: s.optional(s.lazy(() => packageVersionArtifactSchema)),
      status: s.optional(s.lazy(() => statusGetPackageVersionResponseSchema)),
      errorReason: s.optional(s.string()),
      creationDate: s.optional(s.dateTime()),
      lastModifiedDate: s.optional(s.dateTime()),
      sbom: s.optional(s.lazy(() => sbomSchema)),
      sbomValidationStatus: s.optional(s.lazy(() => sbomValidationStatusAwsIoTVersionsApiSchema)),
      recipe: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
