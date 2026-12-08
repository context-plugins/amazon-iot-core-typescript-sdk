import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  loRaWanMulticastSessionSchema,
  type LoRaWanMulticastSession,
} from "./lo-ra-wan-multicast-session.js";

export type GetMulticastGroupSessionResponse = {
  loRaWan?: LoRaWanMulticastSession;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getMulticastGroupSessionResponseSchema: Schema<GetMulticastGroupSessionResponse> =
  s.object<GetMulticastGroupSessionResponse>(
    {
      loRaWan: s.optional(s.lazy(() => loRaWanMulticastSessionSchema)),
      _keysMap: {
        loRaWan: "LoRaWAN",
      },
    },
    { additionalProperties: s.json() },
  );
