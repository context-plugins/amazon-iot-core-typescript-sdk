import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { errorCodeSchema, type ErrorCode } from "./error-code.js";
import { validationResultEnumSchema, type ValidationResultEnum } from "./validation-result-enum.js";

export type SbomValidationResultSummary = {
  /** The name of the SBOM file. */
  fileName?: string;
  /** The end result of the SBOM validation. */
  validationResult?: ValidationResultEnum;
  /** The errorCode representing the validation failure error if the SBOM validation failed. */
  errorCode?: ErrorCode;
  /** The errorMessage representing the validation failure error if the SBOM validation failed. */
  errorMessage?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sbomValidationResultSummarySchema: Schema<SbomValidationResultSummary> =
  s.object<SbomValidationResultSummary>(
    {
      fileName: s.optional(s.string()),
      validationResult: s.optional(s.lazy(() => validationResultEnumSchema)),
      errorCode: s.optional(s.lazy(() => errorCodeSchema)),
      errorMessage: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
