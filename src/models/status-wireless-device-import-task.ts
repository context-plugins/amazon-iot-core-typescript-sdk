import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status information of the wireless device import task. */
export const StatusWirelessDeviceImportTask = {
  Initializing: "INITIALIZING",
  Initialized: "INITIALIZED",
  Pending: "PENDING",
  Complete: "COMPLETE",
  Failed: "FAILED",
  Deleting: "DELETING",
} as const;
export type StatusWirelessDeviceImportTask =
  | (typeof StatusWirelessDeviceImportTask)[keyof typeof StatusWirelessDeviceImportTask]
  | (string & {});

export const statusWirelessDeviceImportTaskSchema: EnumSchema<StatusWirelessDeviceImportTask> =
  s.enumOf<StatusWirelessDeviceImportTask>(StatusWirelessDeviceImportTask);
