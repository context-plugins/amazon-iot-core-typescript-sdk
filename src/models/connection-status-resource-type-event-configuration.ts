import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  loRaWanConnectionStatusResourceTypeEventConfigurationSchema,
  type LoRaWanConnectionStatusResourceTypeEventConfiguration,
} from "./lo-ra-wan-connection-status-resource-type-event-configuration.js";

export type ConnectionStatusResourceTypeEventConfiguration = {
  loRaWan?: LoRaWanConnectionStatusResourceTypeEventConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const connectionStatusResourceTypeEventConfigurationSchema: Schema<ConnectionStatusResourceTypeEventConfiguration> =
  s.object<ConnectionStatusResourceTypeEventConfiguration>(
    {
      loRaWan: s.optional(s.lazy(() => loRaWanConnectionStatusResourceTypeEventConfigurationSchema)),
      _keysMap: {
        loRaWan: "LoRaWAN",
      },
    },
    { additionalProperties: s.json() },
  );
