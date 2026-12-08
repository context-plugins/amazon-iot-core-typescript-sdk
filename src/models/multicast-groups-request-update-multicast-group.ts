import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { loRaWanMulticastSchema, type LoRaWanMulticast } from "./lo-ra-wan-multicast.js";

export type MulticastGroupsRequestUpdateMulticastGroup = {
  name?: string;
  description?: string;
  loRaWan?: LoRaWanMulticast;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const multicastGroupsRequestUpdateMulticastGroupSchema: Schema<MulticastGroupsRequestUpdateMulticastGroup> =
  s.object<MulticastGroupsRequestUpdateMulticastGroup>(
    {
      name: s.optional(s.string()),
      description: s.optional(s.string()),
      loRaWan: s.optional(s.lazy(() => loRaWanMulticastSchema)),
      _keysMap: {
        name: "Name",
        description: "Description",
        loRaWan: "LoRaWAN",
      },
    },
    { additionalProperties: s.json() },
  );
