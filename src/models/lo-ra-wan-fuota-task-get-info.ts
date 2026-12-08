import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type LoRaWanFuotaTaskGetInfo = {
  rfRegion?: string;
  startTime?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const loRaWanFuotaTaskGetInfoSchema: Schema<LoRaWanFuotaTaskGetInfo> =
  s.object<LoRaWanFuotaTaskGetInfo>(
    {
      rfRegion: s.optional(s.string()),
      startTime: s.optional(s.dateTime()),
      _keysMap: {
        rfRegion: "RfRegion",
        startTime: "StartTime",
      },
    },
    { additionalProperties: s.json() },
  );
