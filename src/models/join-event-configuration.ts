import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  loRaWanJoinEventNotificationConfigurationsSchema,
  type LoRaWanJoinEventNotificationConfigurations,
} from "./lo-ra-wan-join-event-notification-configurations.js";
import {
  wirelessDeviceIdEventTopicJoinEventConfigurationSchema,
  type WirelessDeviceIdEventTopicJoinEventConfiguration,
} from "./wireless-device-id-event-topic-join-event-configuration.js";

export type JoinEventConfiguration = {
  loRaWan?: LoRaWanJoinEventNotificationConfigurations;
  /** Denotes whether the wireless device ID join event topic is enabled or disabled. */
  wirelessDeviceIdEventTopic?: WirelessDeviceIdEventTopicJoinEventConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const joinEventConfigurationSchema: Schema<JoinEventConfiguration> = s.object<JoinEventConfiguration>(
  {
    loRaWan: s.optional(s.lazy(() => loRaWanJoinEventNotificationConfigurationsSchema)),
    wirelessDeviceIdEventTopic: s.optional(
      s.lazy(() => wirelessDeviceIdEventTopicJoinEventConfigurationSchema),
    ),
    _keysMap: {
      loRaWan: "LoRaWAN",
      wirelessDeviceIdEventTopic: "WirelessDeviceIdEventTopic",
    },
  },
  { additionalProperties: s.json() },
);
