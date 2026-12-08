import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const ResourceTypeVariantUnjwsy = {
  WirelessDevice: "WirelessDevice",
  WirelessGateway: "WirelessGateway",
} as const;
export type ResourceTypeVariantUnjwsy =
  | (typeof ResourceTypeVariantUnjwsy)[keyof typeof ResourceTypeVariantUnjwsy]
  | (string & {});

export const resourceTypeVariantUnjwsySchema: EnumSchema<ResourceTypeVariantUnjwsy> =
  s.enumOf<ResourceTypeVariantUnjwsy>(ResourceTypeVariantUnjwsy);
