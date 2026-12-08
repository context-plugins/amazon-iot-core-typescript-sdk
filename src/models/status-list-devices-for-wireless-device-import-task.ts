import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const StatusListDevicesForWirelessDeviceImportTask = {
  Initialized: "INITIALIZED",
  Pending: "PENDING",
  Onboarded: "ONBOARDED",
  Failed: "FAILED",
} as const;
export type StatusListDevicesForWirelessDeviceImportTask =
  | (typeof StatusListDevicesForWirelessDeviceImportTask)[keyof typeof StatusListDevicesForWirelessDeviceImportTask]
  | (string & {});

export const statusListDevicesForWirelessDeviceImportTaskSchema: EnumSchema<StatusListDevicesForWirelessDeviceImportTask> =
  s.enumOf<StatusListDevicesForWirelessDeviceImportTask>(StatusListDevicesForWirelessDeviceImportTask);
