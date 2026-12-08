import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The wireless device type. */
export const TypeAwsIoTLogLevelsApi = {
  Sidewalk: "Sidewalk",
  LoRaWan: "LoRaWAN",
} as const;
export type TypeAwsIoTLogLevelsApi =
  | (typeof TypeAwsIoTLogLevelsApi)[keyof typeof TypeAwsIoTLogLevelsApi]
  | (string & {});

export const typeAwsIoTLogLevelsApiSchema: EnumSchema<TypeAwsIoTLogLevelsApi> =
  s.enumOf<TypeAwsIoTLogLevelsApi>(TypeAwsIoTLogLevelsApi);
