import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ApiIotdeviceadvisorResourceNotFoundExceptionError = {
  /** Sends a Resource Not Found Exception message. */
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const apiIotdeviceadvisorResourceNotFoundExceptionErrorSchema: Schema<ApiIotdeviceadvisorResourceNotFoundExceptionError> =
  s.object<ApiIotdeviceadvisorResourceNotFoundExceptionError>(
    {
      message: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
