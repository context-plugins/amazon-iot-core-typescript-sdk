import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type IndexNotReadyException = {
  /** The message for the exception. */
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const indexNotReadyExceptionSchema: Schema<IndexNotReadyException> = s.object<IndexNotReadyException>(
  {
    message: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
