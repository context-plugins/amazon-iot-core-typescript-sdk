import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Denotes whether the wireless gateway ID connection status event topic is enabled or disabled. */
export const WirelessGatewayIdEventTopic = {
  Enabled: "Enabled",
  Disabled: "Disabled",
} as const;
export type WirelessGatewayIdEventTopic =
  | (typeof WirelessGatewayIdEventTopic)[keyof typeof WirelessGatewayIdEventTopic]
  | (string & {});

export const wirelessGatewayIdEventTopicSchema: EnumSchema<WirelessGatewayIdEventTopic> =
  s.enumOf<WirelessGatewayIdEventTopic>(WirelessGatewayIdEventTopic);
