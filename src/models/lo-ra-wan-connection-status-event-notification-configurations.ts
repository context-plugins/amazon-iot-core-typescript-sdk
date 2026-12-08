import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { gatewayEuiEventTopicSchema, type GatewayEuiEventTopic } from "./gateway-eui-event-topic.js";

export type LoRaWanConnectionStatusEventNotificationConfigurations = {
  /** Denotes whether the gateway EUI connection status event topic is enabled or disabled. */
  gatewayEuiEventTopic?: GatewayEuiEventTopic;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const loRaWanConnectionStatusEventNotificationConfigurationsSchema: Schema<LoRaWanConnectionStatusEventNotificationConfigurations> =
  s.object<LoRaWanConnectionStatusEventNotificationConfigurations>(
    {
      gatewayEuiEventTopic: s.optional(s.lazy(() => gatewayEuiEventTopicSchema)),
      _keysMap: {
        gatewayEuiEventTopic: "GatewayEuiEventTopic",
      },
    },
    { additionalProperties: s.json() },
  );
