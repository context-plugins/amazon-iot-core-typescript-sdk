import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  sidewalkEventNotificationConfigurationsSchema,
  type SidewalkEventNotificationConfigurations,
} from "./sidewalk-event-notification-configurations.js";
import {
  wirelessDeviceIdEventTopicSchema,
  type WirelessDeviceIdEventTopic,
} from "./wireless-device-id-event-topic.js";

export type DeviceRegistrationStateEventConfiguration = {
  sidewalk?: SidewalkEventNotificationConfigurations;
  /**
   * Denotes whether the wireless device ID device registration state event topic is enabled or
   * disabled.
   */
  wirelessDeviceIdEventTopic?: WirelessDeviceIdEventTopic;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deviceRegistrationStateEventConfigurationSchema: Schema<DeviceRegistrationStateEventConfiguration> =
  s.object<DeviceRegistrationStateEventConfiguration>(
    {
      sidewalk: s.optional(s.lazy(() => sidewalkEventNotificationConfigurationsSchema)),
      wirelessDeviceIdEventTopic: s.optional(s.lazy(() => wirelessDeviceIdEventTopicSchema)),
      _keysMap: {
        sidewalk: "Sidewalk",
        wirelessDeviceIdEventTopic: "WirelessDeviceIdEventTopic",
      },
    },
    { additionalProperties: s.json() },
  );
