import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const ThingPrincipalTypeVariantDzwner = {
  ExclusiveThing: "EXCLUSIVE_THING",
  NonExclusiveThing: "NON_EXCLUSIVE_THING",
} as const;
export type ThingPrincipalTypeVariantDzwner =
  | (typeof ThingPrincipalTypeVariantDzwner)[keyof typeof ThingPrincipalTypeVariantDzwner]
  | (string & {});

export const thingPrincipalTypeVariantDzwnerSchema: EnumSchema<ThingPrincipalTypeVariantDzwner> =
  s.enumOf<ThingPrincipalTypeVariantDzwner>(ThingPrincipalTypeVariantDzwner);
