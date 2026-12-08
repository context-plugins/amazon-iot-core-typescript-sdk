import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { devEuiEventTopicSchema, type DevEuiEventTopic } from "./dev-eui-event-topic.js";

export type LoRaWanJoinEventNotificationConfigurations = {
  /** Denotes whether the Dev EUI join event topic is enabled or disabled. */
  devEuiEventTopic?: DevEuiEventTopic;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const loRaWanJoinEventNotificationConfigurationsSchema: Schema<LoRaWanJoinEventNotificationConfigurations> =
  s.object<LoRaWanJoinEventNotificationConfigurations>(
    {
      devEuiEventTopic: s.optional(s.lazy(() => devEuiEventTopicSchema)),
      _keysMap: {
        devEuiEventTopic: "DevEuiEventTopic",
      },
    },
    { additionalProperties: s.json() },
  );
