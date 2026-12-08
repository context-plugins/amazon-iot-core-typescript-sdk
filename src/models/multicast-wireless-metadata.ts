import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  loRaWanMulticastMetadataSchema,
  type LoRaWanMulticastMetadata,
} from "./lo-ra-wan-multicast-metadata.js";

export type MulticastWirelessMetadata = {
  loRaWan?: LoRaWanMulticastMetadata;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const multicastWirelessMetadataSchema: Schema<MulticastWirelessMetadata> =
  s.object<MulticastWirelessMetadata>(
    {
      loRaWan: s.optional(s.lazy(() => loRaWanMulticastMetadataSchema)),
      _keysMap: {
        loRaWan: "LoRaWAN",
      },
    },
    { additionalProperties: s.json() },
  );
