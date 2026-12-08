import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DataJobsIotInvalidStateTransitionExceptionError = {
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dataJobsIotInvalidStateTransitionExceptionErrorSchema: Schema<DataJobsIotInvalidStateTransitionExceptionError> =
  s.object<DataJobsIotInvalidStateTransitionExceptionError>(
    {
      message: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
