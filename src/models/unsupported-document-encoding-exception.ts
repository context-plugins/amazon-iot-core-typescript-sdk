import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UnsupportedDocumentEncodingException = {
  /** The message for the exception. */
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const unsupportedDocumentEncodingExceptionSchema: Schema<UnsupportedDocumentEncodingException> =
  s.object<UnsupportedDocumentEncodingException>(
    {
      message: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
