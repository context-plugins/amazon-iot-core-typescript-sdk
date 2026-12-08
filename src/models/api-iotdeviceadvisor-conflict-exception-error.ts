import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ApiIotdeviceadvisorConflictExceptionError = {
  /** Sends a Conflict Exception message. */
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const apiIotdeviceadvisorConflictExceptionErrorSchema: Schema<ApiIotdeviceadvisorConflictExceptionError> =
  s.object<ApiIotdeviceadvisorConflictExceptionError>(
    {
      message: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
