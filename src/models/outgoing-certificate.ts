import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type OutgoingCertificate = {
  /** The certificate ARN. */
  certificateArn?: string;
  /** The certificate ID. */
  certificateId?: string;
  /** The Amazon Web Services account to which the transfer was made. */
  transferredTo?: string;
  /** The date the transfer was initiated. */
  transferDate?: Date;
  /** The transfer message. */
  transferMessage?: string;
  /** The certificate creation date. */
  creationDate?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const outgoingCertificateSchema: Schema<OutgoingCertificate> = s.object<OutgoingCertificate>(
  {
    certificateArn: s.optional(s.string()),
    certificateId: s.optional(s.string()),
    transferredTo: s.optional(s.string()),
    transferDate: s.optional(s.dateTime()),
    transferMessage: s.optional(s.string()),
    creationDate: s.optional(s.dateTime()),
  },
  { additionalProperties: s.json() },
);
