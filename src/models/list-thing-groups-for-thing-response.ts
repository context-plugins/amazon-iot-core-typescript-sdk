import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { groupNameAndArnSchema, type GroupNameAndArn } from "./group-name-and-arn.js";

export type ListThingGroupsForThingResponse = {
  /** The thing groups. */
  thingGroups?: GroupNameAndArn[];
  /**
   * The token to use to get the next set of results, or null if there are no additional results.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listThingGroupsForThingResponseSchema: Schema<ListThingGroupsForThingResponse> =
  s.object<ListThingGroupsForThingResponse>(
    {
      thingGroups: s.optional(s.array(s.lazy(() => groupNameAndArnSchema))),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
