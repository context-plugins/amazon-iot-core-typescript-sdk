import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const StatusAwsIoTFuotaTasksApi = {
  Pending: "Pending",
  FuotaSessionWaiting: "FuotaSession_Waiting",
  InFuotaSession: "In_FuotaSession",
  FuotaDone: "FuotaDone",
  DeleteWaiting: "Delete_Waiting",
} as const;
export type StatusAwsIoTFuotaTasksApi =
  | (typeof StatusAwsIoTFuotaTasksApi)[keyof typeof StatusAwsIoTFuotaTasksApi]
  | (string & {});

export const statusAwsIoTFuotaTasksApiSchema: EnumSchema<StatusAwsIoTFuotaTasksApi> =
  s.enumOf<StatusAwsIoTFuotaTasksApi>(StatusAwsIoTFuotaTasksApi);
