import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { sbomValidationStatusSchema, type SbomValidationStatus } from "./sbom-validation-status.js";
import { sbomSchema, type Sbom } from "./sbom.js";

export type AssociateSbomWithPackageVersionResponse = {
  /** The name of the new software package. */
  packageName?: string;
  /** The name of the new package version. */
  versionName?: string;
  sbom?: Sbom;
  /**
   * The status of the initial validation for the software bill of materials against the Software
   * Package Data Exchange (SPDX) and CycloneDX industry standard formats.
   */
  sbomValidationStatus?: SbomValidationStatus;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const associateSbomWithPackageVersionResponseSchema: Schema<AssociateSbomWithPackageVersionResponse> =
  s.object<AssociateSbomWithPackageVersionResponse>(
    {
      packageName: s.optional(s.string()),
      versionName: s.optional(s.string()),
      sbom: s.optional(s.lazy(() => sbomSchema)),
      sbomValidationStatus: s.optional(s.lazy(() => sbomValidationStatusSchema)),
    },
    { additionalProperties: s.json() },
  );
