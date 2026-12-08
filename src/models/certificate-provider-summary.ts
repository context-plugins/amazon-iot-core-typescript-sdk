import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CertificateProviderSummary = {
  /** The name of the certificate provider. */
  certificateProviderName?: string;
  /** The ARN of the certificate provider. */
  certificateProviderArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const certificateProviderSummarySchema: Schema<CertificateProviderSummary> =
  s.object<CertificateProviderSummary>(
    {
      certificateProviderName: s.optional(s.string()),
      certificateProviderArn: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
