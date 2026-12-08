import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DataAtsIotConflictExceptionError = {
  /** The message for the exception. */
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dataAtsIotConflictExceptionErrorSchema: Schema<DataAtsIotConflictExceptionError> =
  s.object<DataAtsIotConflictExceptionError>(
    {
      message: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
