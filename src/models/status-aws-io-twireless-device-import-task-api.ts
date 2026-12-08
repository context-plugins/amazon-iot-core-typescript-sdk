import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The import task status. */
export const StatusAwsIoTWirelessDeviceImportTaskApi = {
  Initializing: "INITIALIZING",
  Initialized: "INITIALIZED",
  Pending: "PENDING",
  Complete: "COMPLETE",
  Failed: "FAILED",
  Deleting: "DELETING",
} as const;
export type StatusAwsIoTWirelessDeviceImportTaskApi =
  | (typeof StatusAwsIoTWirelessDeviceImportTaskApi)[keyof typeof StatusAwsIoTWirelessDeviceImportTaskApi]
  | (string & {});

export const statusAwsIoTWirelessDeviceImportTaskApiSchema: EnumSchema<StatusAwsIoTWirelessDeviceImportTaskApi> =
  s.enumOf<StatusAwsIoTWirelessDeviceImportTaskApi>(StatusAwsIoTWirelessDeviceImportTaskApi);
