import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  loRaWanFuotaTaskGetInfoSchema,
  type LoRaWanFuotaTaskGetInfo,
} from "./lo-ra-wan-fuota-task-get-info.js";
import {
  statusAwsIoTFuotaTasksApiSchema,
  type StatusAwsIoTFuotaTasksApi,
} from "./status-aws-io-tfuota-tasks-api.js";

export type GetFuotaTaskResponse = {
  arn?: string;
  id?: string;
  status?: StatusAwsIoTFuotaTasksApi;
  name?: string;
  description?: string;
  loRaWan?: LoRaWanFuotaTaskGetInfo;
  firmwareUpdateImage?: string;
  firmwareUpdateRole?: string;
  createdAt?: Date;
  redundancyPercent?: number;
  fragmentSizeBytes?: number;
  fragmentIntervalMs?: number;
  descriptor?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getFuotaTaskResponseSchema: Schema<GetFuotaTaskResponse> = s.object<GetFuotaTaskResponse>(
  {
    arn: s.optional(s.string()),
    id: s.optional(s.string()),
    status: s.optional(s.lazy(() => statusAwsIoTFuotaTasksApiSchema)),
    name: s.optional(s.string()),
    description: s.optional(s.string()),
    loRaWan: s.optional(s.lazy(() => loRaWanFuotaTaskGetInfoSchema)),
    firmwareUpdateImage: s.optional(s.string()),
    firmwareUpdateRole: s.optional(s.string()),
    createdAt: s.optional(s.dateTime()),
    redundancyPercent: s.optional(s.int()),
    fragmentSizeBytes: s.optional(s.int()),
    fragmentIntervalMs: s.optional(s.int()),
    descriptor: s.optional(s.string()),
    _keysMap: {
      arn: "Arn",
      id: "Id",
      status: "Status",
      name: "Name",
      description: "Description",
      loRaWan: "LoRaWAN",
      firmwareUpdateImage: "FirmwareUpdateImage",
      firmwareUpdateRole: "FirmwareUpdateRole",
      createdAt: "CreatedAt",
      redundancyPercent: "RedundancyPercent",
      fragmentSizeBytes: "FragmentSizeBytes",
      fragmentIntervalMs: "FragmentIntervalMS",
      descriptor: "Descriptor",
    },
  },
  { additionalProperties: s.json() },
);
