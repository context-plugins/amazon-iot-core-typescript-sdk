import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ApiIotdeviceadvisorConflictException = {
  /** Sends a Conflict Exception message. */
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const apiIotdeviceadvisorConflictExceptionSchema: Schema<ApiIotdeviceadvisorConflictException> =
  s.object<ApiIotdeviceadvisorConflictException>(
    {
      message: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
