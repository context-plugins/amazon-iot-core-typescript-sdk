import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  loRaWanJoinResourceTypeEventConfigurationSchema,
  type LoRaWanJoinResourceTypeEventConfiguration,
} from "./lo-ra-wan-join-resource-type-event-configuration.js";

export type JoinResourceTypeEventConfiguration = {
  loRaWan?: LoRaWanJoinResourceTypeEventConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const joinResourceTypeEventConfigurationSchema: Schema<JoinResourceTypeEventConfiguration> =
  s.object<JoinResourceTypeEventConfiguration>(
    {
      loRaWan: s.optional(s.lazy(() => loRaWanJoinResourceTypeEventConfigurationSchema)),
      _keysMap: {
        loRaWan: "LoRaWAN",
      },
    },
    { additionalProperties: s.json() },
  );
