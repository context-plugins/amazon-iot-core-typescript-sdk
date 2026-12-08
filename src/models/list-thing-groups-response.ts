import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { groupNameAndArnSchema, type GroupNameAndArn } from "./group-name-and-arn.js";

export type ListThingGroupsResponse = {
  /** The thing groups. */
  thingGroups?: GroupNameAndArn[];
  /**
   * The token to use to get the next set of results. Will not be returned if operation has returned
   * all results.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listThingGroupsResponseSchema: Schema<ListThingGroupsResponse> =
  s.object<ListThingGroupsResponse>(
    {
      thingGroups: s.optional(s.array(s.lazy(() => groupNameAndArnSchema))),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
