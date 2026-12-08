import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ResourceAlreadyExistsExceptionError = {
  /** The message for the exception. */
  message?: string;
  /** The ID of the resource that caused the exception. */
  resourceId?: string;
  /** The ARN of the resource that caused the exception. */
  resourceArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const resourceAlreadyExistsExceptionErrorSchema: Schema<ResourceAlreadyExistsExceptionError> =
  s.object<ResourceAlreadyExistsExceptionError>(
    {
      message: s.optional(s.string()),
      resourceId: s.optional(s.string()),
      resourceArn: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
