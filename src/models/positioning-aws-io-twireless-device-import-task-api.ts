import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The integration status of the Device Location feature for LoRaWAN and Sidewalk devices. */
export const PositioningAwsIoTWirelessDeviceImportTaskApi = {
  Enabled: "Enabled",
  Disabled: "Disabled",
} as const;
export type PositioningAwsIoTWirelessDeviceImportTaskApi =
  | (typeof PositioningAwsIoTWirelessDeviceImportTaskApi)[keyof typeof PositioningAwsIoTWirelessDeviceImportTaskApi]
  | (string & {});

export const positioningAwsIoTWirelessDeviceImportTaskApiSchema: EnumSchema<PositioningAwsIoTWirelessDeviceImportTaskApi> =
  s.enumOf<PositioningAwsIoTWirelessDeviceImportTaskApi>(PositioningAwsIoTWirelessDeviceImportTaskApi);
