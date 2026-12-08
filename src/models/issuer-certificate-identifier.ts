import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type IssuerCertificateIdentifier = {
  /** The subject of the issuer certificate. */
  issuerCertificateSubject?: string;
  /** The issuer ID. */
  issuerId?: string;
  /** The issuer certificate serial number. */
  issuerCertificateSerialNumber?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const issuerCertificateIdentifierSchema: Schema<IssuerCertificateIdentifier> =
  s.object<IssuerCertificateIdentifier>(
    {
      issuerCertificateSubject: s.optional(s.string()),
      issuerId: s.optional(s.string()),
      issuerCertificateSerialNumber: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
