import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListThingsInBillingGroupResponse = {
  /** A list of things in the billing group. */
  things?: string[];
  /**
   * The token to use to get the next set of results. Will not be returned if operation has returned
   * all results.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listThingsInBillingGroupResponseSchema: Schema<ListThingsInBillingGroupResponse> =
  s.object<ListThingsInBillingGroupResponse>(
    {
      things: s.optional(s.array(s.string())),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
