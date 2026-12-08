import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type TlsConfig = {
  /**
   * The security policy for a domain configuration. For more information, see Security policies in
   * the Amazon Web Services IoT Core developer guide.
   */
  securityPolicy?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const tlsConfigSchema: Schema<TlsConfig> = s.object<TlsConfig>(
  {
    securityPolicy: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
