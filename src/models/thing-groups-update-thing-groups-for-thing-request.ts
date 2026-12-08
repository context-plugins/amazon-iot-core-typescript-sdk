import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ThingGroupsUpdateThingGroupsForThingRequest = {
  /** The thing whose group memberships will be updated. */
  thingName?: string;
  /** The groups to which the thing will be added. */
  thingGroupsToAdd?: string[];
  /** The groups from which the thing will be removed. */
  thingGroupsToRemove?: string[];
  /**
   * Override dynamic thing groups with static thing groups when 10-group limit is reached. If a
   * thing belongs to 10 thing groups, and one or more of those groups are dynamic thing groups,
   * adding a thing to a static group removes the thing from the last dynamic group.
   */
  overrideDynamicGroups?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const thingGroupsUpdateThingGroupsForThingRequestSchema: Schema<ThingGroupsUpdateThingGroupsForThingRequest> =
  s.object<ThingGroupsUpdateThingGroupsForThingRequest>(
    {
      thingName: s.optional(s.string()),
      thingGroupsToAdd: s.optional(s.array(s.string())),
      thingGroupsToRemove: s.optional(s.array(s.string())),
      overrideDynamicGroups: s.optional(s.boolean()),
    },
    { additionalProperties: s.json() },
  );
