import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { principalThingObjectSchema, type PrincipalThingObject } from "./principal-thing-object.js";

export type ListPrincipalThingsV2Response = {
  /**
   * A list of thingPrincipalObject that represents the principal and the type of relation it has
   * with the thing.
   */
  principalThingObjects?: PrincipalThingObject[];
  /**
   * The token to use to get the next set of results, or null if there are no additional results.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listPrincipalThingsV2ResponseSchema: Schema<ListPrincipalThingsV2Response> =
  s.object<ListPrincipalThingsV2Response>(
    {
      principalThingObjects: s.optional(s.array(s.lazy(() => principalThingObjectSchema))),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
