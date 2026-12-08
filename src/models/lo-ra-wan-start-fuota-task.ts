import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type LoRaWanStartFuotaTask = {
  startTime?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const loRaWanStartFuotaTaskSchema: Schema<LoRaWanStartFuotaTask> = s.object<LoRaWanStartFuotaTask>(
  {
    startTime: s.optional(s.dateTime()),
    _keysMap: {
      startTime: "StartTime",
    },
  },
  { additionalProperties: s.json() },
);
