import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ThingGroupsAddThingToThingGroupRequest = {
  /** The name of the group to which you are adding a thing. */
  thingGroupName?: string;
  /** The ARN of the group to which you are adding a thing. */
  thingGroupArn?: string;
  /** The name of the thing to add to a group. */
  thingName?: string;
  /** The ARN of the thing to add to a group. */
  thingArn?: string;
  /**
   * Override dynamic thing groups with static thing groups when 10-group limit is reached. If a
   * thing belongs to 10 thing groups, and one or more of those groups are dynamic thing groups,
   * adding a thing to a static group removes the thing from the last dynamic group.
   */
  overrideDynamicGroups?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const thingGroupsAddThingToThingGroupRequestSchema: Schema<ThingGroupsAddThingToThingGroupRequest> =
  s.object<ThingGroupsAddThingToThingGroupRequest>(
    {
      thingGroupName: s.optional(s.string()),
      thingGroupArn: s.optional(s.string()),
      thingName: s.optional(s.string()),
      thingArn: s.optional(s.string()),
      overrideDynamicGroups: s.optional(s.boolean()),
    },
    { additionalProperties: s.json() },
  );
