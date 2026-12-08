import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Denotes whether the gateway EUI connection status event topic is enabled or disabled. */
export const GatewayEuiEventTopic = {
  Enabled: "Enabled",
  Disabled: "Disabled",
} as const;
export type GatewayEuiEventTopic =
  | (typeof GatewayEuiEventTopic)[keyof typeof GatewayEuiEventTopic]
  | (string & {});

export const gatewayEuiEventTopicSchema: EnumSchema<GatewayEuiEventTopic> =
  s.enumOf<GatewayEuiEventTopic>(GatewayEuiEventTopic);
