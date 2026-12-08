import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The status of the validation for a new software bill of materials added to a software package
 * version.
 */
export const SbomValidationStatusAwsIoTVersionsApi = {
  InProgress: "IN_PROGRESS",
  Failed: "FAILED",
  Succeeded: "SUCCEEDED",
} as const;
export type SbomValidationStatusAwsIoTVersionsApi =
  | (typeof SbomValidationStatusAwsIoTVersionsApi)[keyof typeof SbomValidationStatusAwsIoTVersionsApi]
  | (string & {});

export const sbomValidationStatusAwsIoTVersionsApiSchema: EnumSchema<SbomValidationStatusAwsIoTVersionsApi> =
  s.enumOf<SbomValidationStatusAwsIoTVersionsApi>(SbomValidationStatusAwsIoTVersionsApi);
