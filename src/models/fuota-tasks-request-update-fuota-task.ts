import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { loRaWanFuotaTaskSchema, type LoRaWanFuotaTask } from "./lo-ra-wan-fuota-task.js";

export type FuotaTasksRequestUpdateFuotaTask = {
  name?: string;
  description?: string;
  loRaWan?: LoRaWanFuotaTask;
  firmwareUpdateImage?: string;
  firmwareUpdateRole?: string;
  redundancyPercent?: number;
  fragmentSizeBytes?: number;
  fragmentIntervalMs?: number;
  descriptor?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const fuotaTasksRequestUpdateFuotaTaskSchema: Schema<FuotaTasksRequestUpdateFuotaTask> =
  s.object<FuotaTasksRequestUpdateFuotaTask>(
    {
      name: s.optional(s.string()),
      description: s.optional(s.string()),
      loRaWan: s.optional(s.lazy(() => loRaWanFuotaTaskSchema)),
      firmwareUpdateImage: s.optional(s.string()),
      firmwareUpdateRole: s.optional(s.string()),
      redundancyPercent: s.optional(s.int()),
      fragmentSizeBytes: s.optional(s.int()),
      fragmentIntervalMs: s.optional(s.int()),
      descriptor: s.optional(s.string()),
      _keysMap: {
        name: "Name",
        description: "Description",
        loRaWan: "LoRaWAN",
        firmwareUpdateImage: "FirmwareUpdateImage",
        firmwareUpdateRole: "FirmwareUpdateRole",
        redundancyPercent: "RedundancyPercent",
        fragmentSizeBytes: "FragmentSizeBytes",
        fragmentIntervalMs: "FragmentIntervalMS",
        descriptor: "Descriptor",
      },
    },
    { additionalProperties: s.json() },
  );
