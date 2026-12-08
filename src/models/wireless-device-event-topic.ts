import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Denotes whether the wireless device join event topic is enabled or disabled. */
export const WirelessDeviceEventTopic = {
  Enabled: "Enabled",
  Disabled: "Disabled",
} as const;
export type WirelessDeviceEventTopic =
  | (typeof WirelessDeviceEventTopic)[keyof typeof WirelessDeviceEventTopic]
  | (string & {});

export const wirelessDeviceEventTopicSchema: EnumSchema<WirelessDeviceEventTopic> =
  s.enumOf<WirelessDeviceEventTopic>(WirelessDeviceEventTopic);
