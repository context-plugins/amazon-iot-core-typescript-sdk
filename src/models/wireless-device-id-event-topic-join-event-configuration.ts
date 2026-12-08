import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Denotes whether the wireless device ID join event topic is enabled or disabled. */
export const WirelessDeviceIdEventTopicJoinEventConfiguration = {
  Enabled: "Enabled",
  Disabled: "Disabled",
} as const;
export type WirelessDeviceIdEventTopicJoinEventConfiguration =
  | (typeof WirelessDeviceIdEventTopicJoinEventConfiguration)[keyof typeof WirelessDeviceIdEventTopicJoinEventConfiguration]
  | (string & {});

export const wirelessDeviceIdEventTopicJoinEventConfigurationSchema: EnumSchema<WirelessDeviceIdEventTopicJoinEventConfiguration> =
  s.enumOf<WirelessDeviceIdEventTopicJoinEventConfiguration>(
    WirelessDeviceIdEventTopicJoinEventConfiguration,
  );
