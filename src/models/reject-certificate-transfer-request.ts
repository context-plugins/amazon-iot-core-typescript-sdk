import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RejectCertificateTransferRequest = {
  /** The reason the certificate transfer was rejected. */
  rejectReason?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const rejectCertificateTransferRequestSchema: Schema<RejectCertificateTransferRequest> =
  s.object<RejectCertificateTransferRequest>(
    {
      rejectReason: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
