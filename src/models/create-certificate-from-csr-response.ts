import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateCertificateFromCsrResponse = {
  /**
   * The Amazon Resource Name (ARN) of the certificate. You can use the ARN as a principal for
   * policy operations.
   */
  certificateArn?: string;
  /** The ID of the certificate. Certificate management operations only take a certificateId. */
  certificateId?: string;
  /** The certificate data, in PEM format. */
  certificatePem?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createCertificateFromCsrResponseSchema: Schema<CreateCertificateFromCsrResponse> =
  s.object<CreateCertificateFromCsrResponse>(
    {
      certificateArn: s.optional(s.string()),
      certificateId: s.optional(s.string()),
      certificatePem: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
