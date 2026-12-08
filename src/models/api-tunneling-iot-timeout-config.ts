import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ApiTunnelingIotTimeoutConfig = {
  /**
   * The maximum amount of time (in minutes) a tunnel can remain open. If not specified,
   * maxLifetimeTimeoutMinutes defaults to 720 minutes. Valid values are from 1 minute to 12 hours
   * (720 minutes)
   */
  maxLifetimeTimeoutMinutes?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const apiTunnelingIotTimeoutConfigSchema: Schema<ApiTunnelingIotTimeoutConfig> =
  s.object<ApiTunnelingIotTimeoutConfig>(
    {
      maxLifetimeTimeoutMinutes: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
