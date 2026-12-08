import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  sidewalkEventNotificationConfigurationsSchema,
  type SidewalkEventNotificationConfigurations,
} from "./sidewalk-event-notification-configurations.js";
import {
  wirelessDeviceIdEventTopicProximityEventConfigurationSchema,
  type WirelessDeviceIdEventTopicProximityEventConfiguration,
} from "./wireless-device-id-event-topic-proximity-event-configuration.js";

export type ProximityEventConfiguration = {
  sidewalk?: SidewalkEventNotificationConfigurations;
  /** Denotes whether the wireless device ID proximity event topic is enabled or disabled. */
  wirelessDeviceIdEventTopic?: WirelessDeviceIdEventTopicProximityEventConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const proximityEventConfigurationSchema: Schema<ProximityEventConfiguration> =
  s.object<ProximityEventConfiguration>(
    {
      sidewalk: s.optional(s.lazy(() => sidewalkEventNotificationConfigurationsSchema)),
      wirelessDeviceIdEventTopic: s.optional(
        s.lazy(() => wirelessDeviceIdEventTopicProximityEventConfigurationSchema),
      ),
      _keysMap: {
        sidewalk: "Sidewalk",
        wirelessDeviceIdEventTopic: "WirelessDeviceIdEventTopic",
      },
    },
    { additionalProperties: s.json() },
  );
