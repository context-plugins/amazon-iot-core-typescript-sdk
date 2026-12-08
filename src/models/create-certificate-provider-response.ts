import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateCertificateProviderResponse = {
  /** The name of the certificate provider. */
  certificateProviderName?: string;
  /** The ARN of the certificate provider. */
  certificateProviderArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createCertificateProviderResponseSchema: Schema<CreateCertificateProviderResponse> =
  s.object<CreateCertificateProviderResponse>(
    {
      certificateProviderName: s.optional(s.string()),
      certificateProviderArn: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
