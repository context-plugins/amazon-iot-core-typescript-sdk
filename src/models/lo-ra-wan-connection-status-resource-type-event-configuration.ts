import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  wirelessGatewayEventTopicSchema,
  type WirelessGatewayEventTopic,
} from "./wireless-gateway-event-topic.js";

export type LoRaWanConnectionStatusResourceTypeEventConfiguration = {
  /** Denotes whether the wireless gateway connection status event topic is enabled or disabled. */
  wirelessGatewayEventTopic?: WirelessGatewayEventTopic;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const loRaWanConnectionStatusResourceTypeEventConfigurationSchema: Schema<LoRaWanConnectionStatusResourceTypeEventConfiguration> =
  s.object<LoRaWanConnectionStatusResourceTypeEventConfiguration>(
    {
      wirelessGatewayEventTopic: s.optional(s.lazy(() => wirelessGatewayEventTopicSchema)),
      _keysMap: {
        wirelessGatewayEventTopic: "WirelessGatewayEventTopic",
      },
    },
    { additionalProperties: s.json() },
  );
