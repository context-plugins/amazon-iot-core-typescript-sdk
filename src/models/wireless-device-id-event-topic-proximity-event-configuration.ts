import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Denotes whether the wireless device ID proximity event topic is enabled or disabled. */
export const WirelessDeviceIdEventTopicProximityEventConfiguration = {
  Enabled: "Enabled",
  Disabled: "Disabled",
} as const;
export type WirelessDeviceIdEventTopicProximityEventConfiguration =
  | (typeof WirelessDeviceIdEventTopicProximityEventConfiguration)[keyof typeof WirelessDeviceIdEventTopicProximityEventConfiguration]
  | (string & {});

export const wirelessDeviceIdEventTopicProximityEventConfigurationSchema: EnumSchema<WirelessDeviceIdEventTopicProximityEventConfiguration> =
  s.enumOf<WirelessDeviceIdEventTopicProximityEventConfiguration>(
    WirelessDeviceIdEventTopicProximityEventConfiguration,
  );
