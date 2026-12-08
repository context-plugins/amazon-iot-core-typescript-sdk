import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ApiIotdeviceadvisorValidationException = {
  /** Sends a Validation Exception message. */
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const apiIotdeviceadvisorValidationExceptionSchema: Schema<ApiIotdeviceadvisorValidationException> =
  s.object<ApiIotdeviceadvisorValidationException>(
    {
      message: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
