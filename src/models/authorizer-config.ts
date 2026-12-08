import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AuthorizerConfig = {
  /** The name of the authorization service for a domain configuration. */
  defaultAuthorizerName?: string;
  /**
   * A Boolean that specifies whether the domain configuration's authorization service can be
   * overridden.
   */
  allowAuthorizerOverride?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const authorizerConfigSchema: Schema<AuthorizerConfig> = s.object<AuthorizerConfig>(
  {
    defaultAuthorizerName: s.optional(s.string()),
    allowAuthorizerOverride: s.optional(s.boolean()),
  },
  { additionalProperties: s.json() },
);
