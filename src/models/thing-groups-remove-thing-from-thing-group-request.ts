import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ThingGroupsRemoveThingFromThingGroupRequest = {
  /** The group name. */
  thingGroupName?: string;
  /** The group ARN. */
  thingGroupArn?: string;
  /** The name of the thing to remove from the group. */
  thingName?: string;
  /** The ARN of the thing to remove from the group. */
  thingArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const thingGroupsRemoveThingFromThingGroupRequestSchema: Schema<ThingGroupsRemoveThingFromThingGroupRequest> =
  s.object<ThingGroupsRemoveThingFromThingGroupRequest>(
    {
      thingGroupName: s.optional(s.string()),
      thingGroupArn: s.optional(s.string()),
      thingName: s.optional(s.string()),
      thingArn: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
