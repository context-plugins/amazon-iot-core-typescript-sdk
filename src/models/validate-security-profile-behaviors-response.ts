import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { validationErrorSchema, type ValidationError } from "./validation-error.js";

export type ValidateSecurityProfileBehaviorsResponse = {
  /** True if the behaviors were valid. */
  valid?: boolean;
  /** The list of any errors found in the behaviors. */
  validationErrors?: ValidationError[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const validateSecurityProfileBehaviorsResponseSchema: Schema<ValidateSecurityProfileBehaviorsResponse> =
  s.object<ValidateSecurityProfileBehaviorsResponse>(
    {
      valid: s.optional(s.boolean()),
      validationErrors: s.optional(s.array(s.lazy(() => validationErrorSchema))),
    },
    { additionalProperties: s.json() },
  );
