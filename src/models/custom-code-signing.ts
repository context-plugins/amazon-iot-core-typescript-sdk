import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  codeSigningCertificateChainSchema,
  type CodeSigningCertificateChain,
} from "./code-signing-certificate-chain.js";
import { codeSigningSignatureSchema, type CodeSigningSignature } from "./code-signing-signature.js";

export type CustomCodeSigning = {
  signature?: CodeSigningSignature;
  certificateChain?: CodeSigningCertificateChain;
  /**
   * The hash algorithm used to code sign the file. You can use a string as the algorithm name if
   * the target over-the-air (OTA) update devices are able to verify the signature that was
   * generated using the same signature algorithm. For example, FreeRTOS uses SHA256 or SHA1, so you
   * can pass either of them based on which was used for generating the signature.
   */
  hashAlgorithm?: string;
  /**
   * The signature algorithm used to code sign the file. You can use a string as the algorithm name
   * if the target over-the-air (OTA) update devices are able to verify the signature that was
   * generated using the same signature algorithm. For example, FreeRTOS uses ECDSA or RSA, so you
   * can pass either of them based on which was used for generating the signature.
   */
  signatureAlgorithm?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const customCodeSigningSchema: Schema<CustomCodeSigning> = s.object<CustomCodeSigning>(
  {
    signature: s.optional(s.lazy(() => codeSigningSignatureSchema)),
    certificateChain: s.optional(s.lazy(() => codeSigningCertificateChainSchema)),
    hashAlgorithm: s.optional(s.string()),
    signatureAlgorithm: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
