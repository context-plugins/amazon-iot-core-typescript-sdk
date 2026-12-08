import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DataJobsIotThrottlingExceptionError = {
  /** The message associated with the exception. */
  message?: string;
  /** The payload associated with the exception. */
  payload?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dataJobsIotThrottlingExceptionErrorSchema: Schema<DataJobsIotThrottlingExceptionError> =
  s.object<DataJobsIotThrottlingExceptionError>(
    {
      message: s.optional(s.string()),
      payload: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
