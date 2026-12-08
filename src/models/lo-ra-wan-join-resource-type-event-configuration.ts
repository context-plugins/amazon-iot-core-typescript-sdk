import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  wirelessDeviceEventTopicSchema,
  type WirelessDeviceEventTopic,
} from "./wireless-device-event-topic.js";

export type LoRaWanJoinResourceTypeEventConfiguration = {
  /** Denotes whether the wireless device join event topic is enabled or disabled. */
  wirelessDeviceEventTopic?: WirelessDeviceEventTopic;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const loRaWanJoinResourceTypeEventConfigurationSchema: Schema<LoRaWanJoinResourceTypeEventConfiguration> =
  s.object<LoRaWanJoinResourceTypeEventConfiguration>(
    {
      wirelessDeviceEventTopic: s.optional(s.lazy(() => wirelessDeviceEventTopicSchema)),
      _keysMap: {
        wirelessDeviceEventTopic: "WirelessDeviceEventTopic",
      },
    },
    { additionalProperties: s.json() },
  );
