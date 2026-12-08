import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The status of the initial validation for the software bill of materials against the Software
 * Package Data Exchange (SPDX) and CycloneDX industry standard formats.
 */
export const SbomValidationStatus = {
  InProgress: "IN_PROGRESS",
  Failed: "FAILED",
  Succeeded: "SUCCEEDED",
} as const;
export type SbomValidationStatus =
  | (typeof SbomValidationStatus)[keyof typeof SbomValidationStatus]
  | (string & {});

export const sbomValidationStatusSchema: EnumSchema<SbomValidationStatus> =
  s.enumOf<SbomValidationStatus>(SbomValidationStatus);
