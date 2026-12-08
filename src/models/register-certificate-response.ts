import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RegisterCertificateResponse = {
  /** The certificate ARN. */
  certificateArn?: string;
  /** The certificate identifier. */
  certificateId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const registerCertificateResponseSchema: Schema<RegisterCertificateResponse> =
  s.object<RegisterCertificateResponse>(
    {
      certificateArn: s.optional(s.string()),
      certificateId: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
