import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CertificatesRequest = {
  /** The certificate signing request (CSR). */
  certificateSigningRequest: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const certificatesRequestSchema: Schema<CertificatesRequest> = s.object<CertificatesRequest>(
  {
    certificateSigningRequest: s.string(),
  },
  { additionalProperties: s.json() },
);
