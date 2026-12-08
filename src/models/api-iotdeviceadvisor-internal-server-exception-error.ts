import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ApiIotdeviceadvisorInternalServerExceptionError = {
  /** Sends an Internal Failure Exception message. */
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const apiIotdeviceadvisorInternalServerExceptionErrorSchema: Schema<ApiIotdeviceadvisorInternalServerExceptionError> =
  s.object<ApiIotdeviceadvisorInternalServerExceptionError>(
    {
      message: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
