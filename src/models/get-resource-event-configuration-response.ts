import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  connectionStatusEventConfigurationSchema,
  type ConnectionStatusEventConfiguration,
} from "./connection-status-event-configuration.js";
import {
  deviceRegistrationStateEventConfigurationSchema,
  type DeviceRegistrationStateEventConfiguration,
} from "./device-registration-state-event-configuration.js";
import { joinEventConfigurationSchema, type JoinEventConfiguration } from "./join-event-configuration.js";
import {
  messageDeliveryStatusEventConfigurationSchema,
  type MessageDeliveryStatusEventConfiguration,
} from "./message-delivery-status-event-configuration.js";
import {
  proximityEventConfigurationSchema,
  type ProximityEventConfiguration,
} from "./proximity-event-configuration.js";

export type GetResourceEventConfigurationResponse = {
  deviceRegistrationState?: DeviceRegistrationStateEventConfiguration;
  proximity?: ProximityEventConfiguration;
  join?: JoinEventConfiguration;
  connectionStatus?: ConnectionStatusEventConfiguration;
  messageDeliveryStatus?: MessageDeliveryStatusEventConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getResourceEventConfigurationResponseSchema: Schema<GetResourceEventConfigurationResponse> =
  s.object<GetResourceEventConfigurationResponse>(
    {
      deviceRegistrationState: s.optional(s.lazy(() => deviceRegistrationStateEventConfigurationSchema)),
      proximity: s.optional(s.lazy(() => proximityEventConfigurationSchema)),
      join: s.optional(s.lazy(() => joinEventConfigurationSchema)),
      connectionStatus: s.optional(s.lazy(() => connectionStatusEventConfigurationSchema)),
      messageDeliveryStatus: s.optional(s.lazy(() => messageDeliveryStatusEventConfigurationSchema)),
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
