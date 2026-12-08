import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { rfRegionSchema, type RfRegion } from "./rf-region.js";

export type LoRaWanFuotaTask = {
  rfRegion?: RfRegion;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const loRaWanFuotaTaskSchema: Schema<LoRaWanFuotaTask> = s.object<LoRaWanFuotaTask>(
  {
    rfRegion: s.optional(s.lazy(() => rfRegionSchema)),
    _keysMap: {
      rfRegion: "RfRegion",
    },
  },
  { additionalProperties: s.json() },
);
