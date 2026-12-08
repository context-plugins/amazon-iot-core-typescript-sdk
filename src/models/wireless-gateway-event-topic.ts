import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Denotes whether the wireless gateway connection status event topic is enabled or disabled. */
export const WirelessGatewayEventTopic = {
  Enabled: "Enabled",
  Disabled: "Disabled",
} as const;
export type WirelessGatewayEventTopic =
  | (typeof WirelessGatewayEventTopic)[keyof typeof WirelessGatewayEventTopic]
  | (string & {});

export const wirelessGatewayEventTopicSchema: EnumSchema<WirelessGatewayEventTopic> =
  s.enumOf<WirelessGatewayEventTopic>(WirelessGatewayEventTopic);
