import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { thingPrincipalObjectSchema, type ThingPrincipalObject } from "./thing-principal-object.js";

export type ListThingPrincipalsV2Response = {
  /**
   * A list of thingPrincipalObject that represents the principal and the type of relation it has
   * with the thing.
   */
  thingPrincipalObjects?: ThingPrincipalObject[];
  /**
   * The token to use to get the next set of results, or null if there are no additional results.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listThingPrincipalsV2ResponseSchema: Schema<ListThingPrincipalsV2Response> =
  s.object<ListThingPrincipalsV2Response>(
    {
      thingPrincipalObjects: s.optional(s.array(s.lazy(() => thingPrincipalObjectSchema))),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
