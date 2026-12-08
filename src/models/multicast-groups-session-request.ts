import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  loRaWanMulticastSessionSchema,
  type LoRaWanMulticastSession,
} from "./lo-ra-wan-multicast-session.js";

export type MulticastGroupsSessionRequest = {
  loRaWan: LoRaWanMulticastSession;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const multicastGroupsSessionRequestSchema: Schema<MulticastGroupsSessionRequest> =
  s.object<MulticastGroupsSessionRequest>(
    {
      loRaWan: loRaWanMulticastSessionSchema,
      _keysMap: {
        loRaWan: "LoRaWAN",
      },
    },
    { additionalProperties: s.json() },
  );
