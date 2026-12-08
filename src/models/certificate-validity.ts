import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CertificateValidity = {
  /** The certificate is not valid before this date. */
  notBefore?: Date;
  /** The certificate is not valid after this date. */
  notAfter?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const certificateValiditySchema: Schema<CertificateValidity> = s.object<CertificateValidity>(
  {
    notBefore: s.optional(s.dateTime()),
    notAfter: s.optional(s.dateTime()),
  },
  { additionalProperties: s.json() },
);
