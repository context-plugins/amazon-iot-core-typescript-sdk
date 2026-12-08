import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ConflictException = {
  message?: string;
  /** A resource with the same name already exists. */
  resourceId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const conflictExceptionSchema: Schema<ConflictException> = s.object<ConflictException>(
  {
    message: s.optional(s.string()),
    resourceId: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
