import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  sidewalkEventNotificationConfigurationsSchema,
  type SidewalkEventNotificationConfigurations,
} from "./sidewalk-event-notification-configurations.js";
import {
  wirelessDeviceIdEventTopicMessageDeliveryStatusEventConfigurationSchema,
  type WirelessDeviceIdEventTopicMessageDeliveryStatusEventConfiguration,
} from "./wireless-device-id-event-topic-message-delivery-status-event-configuration.js";

export type MessageDeliveryStatusEventConfiguration = {
  sidewalk?: SidewalkEventNotificationConfigurations;
  /**
   * Denotes whether the wireless device ID message delivery status event topic is enabled or
   * disabled.
   */
  wirelessDeviceIdEventTopic?: WirelessDeviceIdEventTopicMessageDeliveryStatusEventConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const messageDeliveryStatusEventConfigurationSchema: Schema<MessageDeliveryStatusEventConfiguration> =
  s.object<MessageDeliveryStatusEventConfiguration>(
    {
      sidewalk: s.optional(s.lazy(() => sidewalkEventNotificationConfigurationsSchema)),
      wirelessDeviceIdEventTopic: s.optional(
        s.lazy(() => wirelessDeviceIdEventTopicMessageDeliveryStatusEventConfigurationSchema),
      ),
      _keysMap: {
        sidewalk: "Sidewalk",
        wirelessDeviceIdEventTopic: "WirelessDeviceIdEventTopic",
      },
    },
    { additionalProperties: s.json() },
  );
