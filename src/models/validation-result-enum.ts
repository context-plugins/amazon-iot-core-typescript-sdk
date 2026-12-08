import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The end result of the SBOM validation. */
export const ValidationResultEnum = {
  Failed: "FAILED",
  Succeeded: "SUCCEEDED",
} as const;
export type ValidationResultEnum =
  | (typeof ValidationResultEnum)[keyof typeof ValidationResultEnum]
  | (string & {});

export const validationResultEnumSchema: EnumSchema<ValidationResultEnum> =
  s.enumOf<ValidationResultEnum>(ValidationResultEnum);
