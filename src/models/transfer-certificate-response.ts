import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type TransferCertificateResponse = {
  /** The ARN of the certificate. */
  transferredCertificateArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const transferCertificateResponseSchema: Schema<TransferCertificateResponse> =
  s.object<TransferCertificateResponse>(
    {
      transferredCertificateArn: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
