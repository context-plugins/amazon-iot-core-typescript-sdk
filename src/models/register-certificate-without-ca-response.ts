import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RegisterCertificateWithoutCaResponse = {
  /** The Amazon Resource Name (ARN) of the registered certificate. */
  certificateArn?: string;
  /**
   * The ID of the registered certificate. (The last part of the certificate ARN contains the
   * certificate ID.
   */
  certificateId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const registerCertificateWithoutCaResponseSchema: Schema<RegisterCertificateWithoutCaResponse> =
  s.object<RegisterCertificateWithoutCaResponse>(
    {
      certificateArn: s.optional(s.string()),
      certificateId: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
