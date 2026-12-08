import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type VersionsLimitExceededException = {
  /** The message for the exception. */
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const versionsLimitExceededExceptionSchema: Schema<VersionsLimitExceededException> =
  s.object<VersionsLimitExceededException>(
    {
      message: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
