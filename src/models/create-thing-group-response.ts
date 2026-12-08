import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateThingGroupResponse = {
  /** The thing group name. */
  thingGroupName?: string;
  /** The thing group ARN. */
  thingGroupArn?: string;
  /** The thing group ID. */
  thingGroupId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createThingGroupResponseSchema: Schema<CreateThingGroupResponse> =
  s.object<CreateThingGroupResponse>(
    {
      thingGroupName: s.optional(s.string()),
      thingGroupArn: s.optional(s.string()),
      thingGroupId: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
