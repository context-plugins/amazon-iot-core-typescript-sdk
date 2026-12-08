import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The type of the relation you want to specify when you attach a principal to a thing. The value
 * defaults to NON_EXCLUSIVE_THING. EXCLUSIVE_THING - Attaches the specified principal to the
 * specified thing, exclusively. The thing will be the only thing that’s attached to the principal.
 * NON_EXCLUSIVE_THING - Attaches the specified principal to the specified thing. Multiple things
 * can be attached to the principal.
 */
export const ThingPrincipalType = {
  ExclusiveThing: "EXCLUSIVE_THING",
  NonExclusiveThing: "NON_EXCLUSIVE_THING",
} as const;
export type ThingPrincipalType = (typeof ThingPrincipalType)[keyof typeof ThingPrincipalType] | (string & {});

export const thingPrincipalTypeSchema: EnumSchema<ThingPrincipalType> =
  s.enumOf<ThingPrincipalType>(ThingPrincipalType);
