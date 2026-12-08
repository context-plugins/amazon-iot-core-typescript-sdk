import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AuditCheckConfiguration = {
  /** True if this audit check is enabled for this account. */
  enabled?: boolean;
  /**
   * A structure containing the configName and corresponding configValue for configuring audit
   * checks.
   */
  configuration?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const auditCheckConfigurationSchema: Schema<AuditCheckConfiguration> =
  s.object<AuditCheckConfiguration>(
    {
      enabled: s.optional(s.boolean()),
      configuration: s.optional(s.record(s.string(), s.string())),
    },
    { additionalProperties: s.json() },
  );
