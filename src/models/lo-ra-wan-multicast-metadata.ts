import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type LoRaWanMulticastMetadata = {
  fPort?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const loRaWanMulticastMetadataSchema: Schema<LoRaWanMulticastMetadata> =
  s.object<LoRaWanMulticastMetadata>(
    {
      fPort: s.optional(s.int()),
      _keysMap: {
        fPort: "FPort",
      },
    },
    { additionalProperties: s.json() },
  );
