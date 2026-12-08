import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { apiIotwirelessTagSchema, type ApiIotwirelessTag } from "./api-iotwireless-tag.js";
import { loRaWanFuotaTaskSchema, type LoRaWanFuotaTask } from "./lo-ra-wan-fuota-task.js";

export type FuotaTasksRequest = {
  name?: string;
  description?: string;
  clientRequestToken?: string;
  loRaWan?: LoRaWanFuotaTask;
  firmwareUpdateImage: string;
  firmwareUpdateRole: string;
  tags?: ApiIotwirelessTag[];
  redundancyPercent?: number;
  fragmentSizeBytes?: number;
  fragmentIntervalMs?: number;
  descriptor?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const fuotaTasksRequestSchema: Schema<FuotaTasksRequest> = s.object<FuotaTasksRequest>(
  {
    name: s.optional(s.string()),
    description: s.optional(s.string()),
    clientRequestToken: s.optional(s.string()),
    loRaWan: s.optional(s.lazy(() => loRaWanFuotaTaskSchema)),
    firmwareUpdateImage: s.string(),
    firmwareUpdateRole: s.string(),
    tags: s.optional(s.array(s.lazy(() => apiIotwirelessTagSchema))),
    redundancyPercent: s.optional(s.int()),
    fragmentSizeBytes: s.optional(s.int()),
    fragmentIntervalMs: s.optional(s.int()),
    descriptor: s.optional(s.string()),
    _keysMap: {
      name: "Name",
      description: "Description",
      clientRequestToken: "ClientRequestToken",
      loRaWan: "LoRaWAN",
      firmwareUpdateImage: "FirmwareUpdateImage",
      firmwareUpdateRole: "FirmwareUpdateRole",
      tags: "Tags",
      redundancyPercent: "RedundancyPercent",
      fragmentSizeBytes: "FragmentSizeBytes",
      fragmentIntervalMs: "FragmentIntervalMS",
      descriptor: "Descriptor",
    },
  },
  { additionalProperties: s.json() },
);
