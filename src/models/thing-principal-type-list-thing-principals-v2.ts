import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const ThingPrincipalTypeListThingPrincipalsV2 = {
  ExclusiveThing: "EXCLUSIVE_THING",
  NonExclusiveThing: "NON_EXCLUSIVE_THING",
} as const;
export type ThingPrincipalTypeListThingPrincipalsV2 =
  | (typeof ThingPrincipalTypeListThingPrincipalsV2)[keyof typeof ThingPrincipalTypeListThingPrincipalsV2]
  | (string & {});

export const thingPrincipalTypeListThingPrincipalsV2Schema: EnumSchema<ThingPrincipalTypeListThingPrincipalsV2> =
  s.enumOf<ThingPrincipalTypeListThingPrincipalsV2>(ThingPrincipalTypeListThingPrincipalsV2);
