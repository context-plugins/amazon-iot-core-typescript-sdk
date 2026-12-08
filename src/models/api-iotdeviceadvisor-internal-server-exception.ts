import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ApiIotdeviceadvisorInternalServerException = {
  /** Sends an Internal Failure Exception message. */
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const apiIotdeviceadvisorInternalServerExceptionSchema: Schema<ApiIotdeviceadvisorInternalServerException> =
  s.object<ApiIotdeviceadvisorInternalServerException>(
    {
      message: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
