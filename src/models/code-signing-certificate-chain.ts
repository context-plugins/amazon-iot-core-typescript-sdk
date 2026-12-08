import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CodeSigningCertificateChain = {
  /** The name of the certificate. */
  certificateName?: string;
  /** A base64 encoded binary representation of the code signing certificate chain. */
  inlineDocument?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const codeSigningCertificateChainSchema: Schema<CodeSigningCertificateChain> =
  s.object<CodeSigningCertificateChain>(
    {
      certificateName: s.optional(s.string()),
      inlineDocument: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
