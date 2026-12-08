import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateDynamicThingGroupResponse = {
  /** The dynamic thing group name. */
  thingGroupName?: string;
  /** The dynamic thing group ARN. */
  thingGroupArn?: string;
  /** The dynamic thing group ID. */
  thingGroupId?: string;
  /** The dynamic thing group index name. */
  indexName?: string;
  /** The dynamic thing group search query string. */
  queryString?: string;
  /** The dynamic thing group query version. */
  queryVersion?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createDynamicThingGroupResponseSchema: Schema<CreateDynamicThingGroupResponse> =
  s.object<CreateDynamicThingGroupResponse>(
    {
      thingGroupName: s.optional(s.string()),
      thingGroupArn: s.optional(s.string()),
      thingGroupId: s.optional(s.string()),
      indexName: s.optional(s.string()),
      queryString: s.optional(s.string()),
      queryVersion: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
