import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const DeviceProfileType = {
  Sidewalk: "Sidewalk",
  LoRaWan: "LoRaWAN",
} as const;
export type DeviceProfileType = (typeof DeviceProfileType)[keyof typeof DeviceProfileType] | (string & {});

export const deviceProfileTypeSchema: EnumSchema<DeviceProfileType> =
  s.enumOf<DeviceProfileType>(DeviceProfileType);
