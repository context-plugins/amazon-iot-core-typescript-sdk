import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CodeSigningSignature = {
  /** A base64 encoded binary representation of the code signing signature. */
  inlineDocument?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const codeSigningSignatureSchema: Schema<CodeSigningSignature> = s.object<CodeSigningSignature>(
  {
    inlineDocument: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
