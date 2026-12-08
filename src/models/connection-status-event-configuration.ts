import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  loRaWanConnectionStatusEventNotificationConfigurationsSchema,
  type LoRaWanConnectionStatusEventNotificationConfigurations,
} from "./lo-ra-wan-connection-status-event-notification-configurations.js";
import {
  wirelessGatewayIdEventTopicSchema,
  type WirelessGatewayIdEventTopic,
} from "./wireless-gateway-id-event-topic.js";

export type ConnectionStatusEventConfiguration = {
  loRaWan?: LoRaWanConnectionStatusEventNotificationConfigurations;
  /**
   * Denotes whether the wireless gateway ID connection status event topic is enabled or disabled.
   */
  wirelessGatewayIdEventTopic?: WirelessGatewayIdEventTopic;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const connectionStatusEventConfigurationSchema: Schema<ConnectionStatusEventConfiguration> =
  s.object<ConnectionStatusEventConfiguration>(
    {
      loRaWan: s.optional(s.lazy(() => loRaWanConnectionStatusEventNotificationConfigurationsSchema)),
      wirelessGatewayIdEventTopic: s.optional(s.lazy(() => wirelessGatewayIdEventTopicSchema)),
      _keysMap: {
        loRaWan: "LoRaWAN",
        wirelessGatewayIdEventTopic: "WirelessGatewayIdEventTopic",
      },
    },
    { additionalProperties: s.json() },
  );
