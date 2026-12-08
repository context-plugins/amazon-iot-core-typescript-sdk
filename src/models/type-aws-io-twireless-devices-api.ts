import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Application type, which can be specified to obtain real-time position information of your LoRaWAN
 * device.
 */
export const TypeAwsIoTWirelessDevicesApi = {
  SemtechGeolocation: "SemtechGeolocation",
} as const;
export type TypeAwsIoTWirelessDevicesApi =
  | (typeof TypeAwsIoTWirelessDevicesApi)[keyof typeof TypeAwsIoTWirelessDevicesApi]
  | (string & {});

export const typeAwsIoTWirelessDevicesApiSchema: EnumSchema<TypeAwsIoTWirelessDevicesApi> =
  s.enumOf<TypeAwsIoTWirelessDevicesApi>(TypeAwsIoTWirelessDevicesApi);
