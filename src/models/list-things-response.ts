import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { thingAttributeSchema, type ThingAttribute } from "./thing-attribute.js";

export type ListThingsResponse = {
  /** The things. */
  things?: ThingAttribute[];
  /**
   * The token to use to get the next set of results. Will not be returned if operation has returned
   * all results.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listThingsResponseSchema: Schema<ListThingsResponse> = s.object<ListThingsResponse>(
  {
    things: s.optional(s.array(s.lazy(() => thingAttributeSchema))),
    nextToken: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
