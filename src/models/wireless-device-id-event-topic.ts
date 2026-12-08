import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Denotes whether the wireless device ID device registration state event topic is enabled or
 * disabled.
 */
export const WirelessDeviceIdEventTopic = {
  Enabled: "Enabled",
  Disabled: "Disabled",
} as const;
export type WirelessDeviceIdEventTopic =
  | (typeof WirelessDeviceIdEventTopic)[keyof typeof WirelessDeviceIdEventTopic]
  | (string & {});

export const wirelessDeviceIdEventTopicSchema: EnumSchema<WirelessDeviceIdEventTopic> =
  s.enumOf<WirelessDeviceIdEventTopic>(WirelessDeviceIdEventTopic);
