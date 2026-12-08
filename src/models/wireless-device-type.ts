import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const WirelessDeviceType = {
  Sidewalk: "Sidewalk",
  LoRaWan: "LoRaWAN",
} as const;
export type WirelessDeviceType = (typeof WirelessDeviceType)[keyof typeof WirelessDeviceType] | (string & {});

export const wirelessDeviceTypeSchema: EnumSchema<WirelessDeviceType> =
  s.enumOf<WirelessDeviceType>(WirelessDeviceType);
