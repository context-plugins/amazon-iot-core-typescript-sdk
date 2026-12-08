import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListThingsInThingGroupResponse = {
  /** The things in the specified thing group. */
  things?: string[];
  /**
   * The token to use to get the next set of results, or null if there are no additional results.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listThingsInThingGroupResponseSchema: Schema<ListThingsInThingGroupResponse> =
  s.object<ListThingsInThingGroupResponse>(
    {
      things: s.optional(s.array(s.string())),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
