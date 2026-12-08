import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { keyPairSchema, type KeyPair } from "./key-pair.js";

export type CreateKeysAndCertificateResponse = {
  /** The ARN of the certificate. */
  certificateArn?: string;
  /**
   * The ID of the certificate. IoT issues a default subject name for the certificate (for example,
   * IoT Certificate).
   */
  certificateId?: string;
  /** The certificate data, in PEM format. */
  certificatePem?: string;
  keyPair?: KeyPair;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createKeysAndCertificateResponseSchema: Schema<CreateKeysAndCertificateResponse> =
  s.object<CreateKeysAndCertificateResponse>(
    {
      certificateArn: s.optional(s.string()),
      certificateId: s.optional(s.string()),
      certificatePem: s.optional(s.string()),
      keyPair: s.optional(s.lazy(() => keyPairSchema)),
    },
    { additionalProperties: s.json() },
  );
