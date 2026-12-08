import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { thingPrincipalTypeSchema, type ThingPrincipalType } from "./thing-principal-type.js";

export type ThingPrincipalObject = {
  /** The principal of the thing principal object. */
  principal: string;
  /**
   * The type of the relation you want to specify when you attach a principal to a thing. The value
   * defaults to NON_EXCLUSIVE_THING. EXCLUSIVE_THING - Attaches the specified principal to the
   * specified thing, exclusively. The thing will be the only thing that’s attached to the
   * principal. NON_EXCLUSIVE_THING - Attaches the specified principal to the specified thing.
   * Multiple things can be attached to the principal.
   */
  thingPrincipalType?: ThingPrincipalType;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const thingPrincipalObjectSchema: Schema<ThingPrincipalObject> = s.object<ThingPrincipalObject>(
  {
    principal: s.string(),
    thingPrincipalType: s.optional(s.lazy(() => thingPrincipalTypeSchema)),
  },
  { additionalProperties: s.json() },
);
