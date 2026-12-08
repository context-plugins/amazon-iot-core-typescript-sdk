import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  connectionStatusResourceTypeEventConfigurationSchema,
  type ConnectionStatusResourceTypeEventConfiguration,
} from "./connection-status-resource-type-event-configuration.js";
import {
  deviceRegistrationStateResourceTypeEventConfigurationSchema,
  type DeviceRegistrationStateResourceTypeEventConfiguration,
} from "./device-registration-state-resource-type-event-configuration.js";
import {
  joinResourceTypeEventConfigurationSchema,
  type JoinResourceTypeEventConfiguration,
} from "./join-resource-type-event-configuration.js";
import {
  messageDeliveryStatusResourceTypeEventConfigurationSchema,
  type MessageDeliveryStatusResourceTypeEventConfiguration,
} from "./message-delivery-status-resource-type-event-configuration.js";
import {
  proximityResourceTypeEventConfigurationSchema,
  type ProximityResourceTypeEventConfiguration,
} from "./proximity-resource-type-event-configuration.js";

export type GetEventConfigurationByResourceTypesResponse = {
  deviceRegistrationState?: DeviceRegistrationStateResourceTypeEventConfiguration;
  proximity?: ProximityResourceTypeEventConfiguration;
  join?: JoinResourceTypeEventConfiguration;
  connectionStatus?: ConnectionStatusResourceTypeEventConfiguration;
  messageDeliveryStatus?: MessageDeliveryStatusResourceTypeEventConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getEventConfigurationByResourceTypesResponseSchema: Schema<GetEventConfigurationByResourceTypesResponse> =
  s.object<GetEventConfigurationByResourceTypesResponse>(
    {
      deviceRegistrationState: s.optional(
        s.lazy(() => deviceRegistrationStateResourceTypeEventConfigurationSchema),
      ),
      proximity: s.optional(s.lazy(() => proximityResourceTypeEventConfigurationSchema)),
      join: s.optional(s.lazy(() => joinResourceTypeEventConfigurationSchema)),
      connectionStatus: s.optional(s.lazy(() => connectionStatusResourceTypeEventConfigurationSchema)),
      messageDeliveryStatus: s.optional(
        s.lazy(() => messageDeliveryStatusResourceTypeEventConfigurationSchema),
      ),
      _keysMap: {
        deviceRegistrationState: "DeviceRegistrationState",
        proximity: "Proximity",
        join: "Join",
        connectionStatus: "ConnectionStatus",
        messageDeliveryStatus: "MessageDeliveryStatus",
      },
    },
    { additionalProperties: s.json() },
  );
