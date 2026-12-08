import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The Sidewalk device status, such as provisioned or registered. */
export const StatusAwsIoTWirelessDevicesApi = {
  Provisioned: "PROVISIONED",
  Registered: "REGISTERED",
  Activated: "ACTIVATED",
  Unknown: "UNKNOWN",
} as const;
export type StatusAwsIoTWirelessDevicesApi =
  | (typeof StatusAwsIoTWirelessDevicesApi)[keyof typeof StatusAwsIoTWirelessDevicesApi]
  | (string & {});

export const statusAwsIoTWirelessDevicesApiSchema: EnumSchema<StatusAwsIoTWirelessDevicesApi> =
  s.enumOf<StatusAwsIoTWirelessDevicesApi>(StatusAwsIoTWirelessDevicesApi);
