import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CertificateValidationException = {
  /** Additional information about the exception. */
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const certificateValidationExceptionSchema: Schema<CertificateValidationException> =
  s.object<CertificateValidationException>(
    {
      message: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
