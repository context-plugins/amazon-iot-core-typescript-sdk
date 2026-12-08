import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const ValidationResultListSbomValidationResults = {
  Failed: "FAILED",
  Succeeded: "SUCCEEDED",
} as const;
export type ValidationResultListSbomValidationResults =
  | (typeof ValidationResultListSbomValidationResults)[keyof typeof ValidationResultListSbomValidationResults]
  | (string & {});

export const validationResultListSbomValidationResultsSchema: EnumSchema<ValidationResultListSbomValidationResults> =
  s.enumOf<ValidationResultListSbomValidationResults>(ValidationResultListSbomValidationResults);
