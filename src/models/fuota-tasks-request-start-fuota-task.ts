import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { loRaWanStartFuotaTaskSchema, type LoRaWanStartFuotaTask } from "./lo-ra-wan-start-fuota-task.js";

export type FuotaTasksRequestStartFuotaTask = {
  loRaWan?: LoRaWanStartFuotaTask;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const fuotaTasksRequestStartFuotaTaskSchema: Schema<FuotaTasksRequestStartFuotaTask> =
  s.object<FuotaTasksRequestStartFuotaTask>(
    {
      loRaWan: s.optional(s.lazy(() => loRaWanStartFuotaTaskSchema)),
      _keysMap: {
        loRaWan: "LoRaWAN",
      },
    },
    { additionalProperties: s.json() },
  );
