import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type InvalidStateTransitionException = {
  /** The message for the exception. */
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const invalidStateTransitionExceptionSchema: Schema<InvalidStateTransitionException> =
  s.object<InvalidStateTransitionException>(
    {
      message: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
