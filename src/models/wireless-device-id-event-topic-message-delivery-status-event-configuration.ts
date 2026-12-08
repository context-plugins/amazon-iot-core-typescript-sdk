import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Denotes whether the wireless device ID message delivery status event topic is enabled or
 * disabled.
 */
export const WirelessDeviceIdEventTopicMessageDeliveryStatusEventConfiguration = {
  Enabled: "Enabled",
  Disabled: "Disabled",
} as const;
export type WirelessDeviceIdEventTopicMessageDeliveryStatusEventConfiguration =
  | (typeof WirelessDeviceIdEventTopicMessageDeliveryStatusEventConfiguration)[keyof typeof WirelessDeviceIdEventTopicMessageDeliveryStatusEventConfiguration]
  | (string & {});

export const wirelessDeviceIdEventTopicMessageDeliveryStatusEventConfigurationSchema: EnumSchema<WirelessDeviceIdEventTopicMessageDeliveryStatusEventConfiguration> =
  s.enumOf<WirelessDeviceIdEventTopicMessageDeliveryStatusEventConfiguration>(
    WirelessDeviceIdEventTopicMessageDeliveryStatusEventConfiguration,
  );
