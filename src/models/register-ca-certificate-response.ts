import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RegisterCaCertificateResponse = {
  /** The CA certificate ARN. */
  certificateArn?: string;
  /** The CA certificate identifier. */
  certificateId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const registerCaCertificateResponseSchema: Schema<RegisterCaCertificateResponse> =
  s.object<RegisterCaCertificateResponse>(
    {
      certificateArn: s.optional(s.string()),
      certificateId: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
