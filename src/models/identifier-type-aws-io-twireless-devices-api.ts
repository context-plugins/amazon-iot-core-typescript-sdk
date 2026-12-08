import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const IdentifierTypeAwsIoTWirelessDevicesApi = {
  WirelessDeviceId: "WirelessDeviceId",
  DevEui: "DevEui",
  ThingName: "ThingName",
  SidewalkManufacturingSn: "SidewalkManufacturingSn",
} as const;
export type IdentifierTypeAwsIoTWirelessDevicesApi =
  | (typeof IdentifierTypeAwsIoTWirelessDevicesApi)[keyof typeof IdentifierTypeAwsIoTWirelessDevicesApi]
  | (string & {});

export const identifierTypeAwsIoTWirelessDevicesApiSchema: EnumSchema<IdentifierTypeAwsIoTWirelessDevicesApi> =
  s.enumOf<IdentifierTypeAwsIoTWirelessDevicesApi>(IdentifierTypeAwsIoTWirelessDevicesApi);
