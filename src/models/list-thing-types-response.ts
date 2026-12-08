import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { thingTypeDefinitionSchema, type ThingTypeDefinition } from "./thing-type-definition.js";

export type ListThingTypesResponse = {
  /** The thing types. */
  thingTypes?: ThingTypeDefinition[];
  /**
   * The token for the next set of results. Will not be returned if operation has returned all
   * results.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listThingTypesResponseSchema: Schema<ListThingTypesResponse> = s.object<ListThingTypesResponse>(
  {
    thingTypes: s.optional(s.array(s.lazy(() => thingTypeDefinitionSchema))),
    nextToken: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
