import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tagSchema, type Tag } from "./tag.js";
import { thingGroupPropertiesSchema, type ThingGroupProperties } from "./thing-group-properties.js";

export type ThingGroupsRequest = {
  /** The name of the parent thing group. */
  parentGroupName?: string;
  thingGroupProperties?: ThingGroupProperties;
  /** Metadata which can be used to manage the thing group. */
  tags?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const thingGroupsRequestSchema: Schema<ThingGroupsRequest> = s.object<ThingGroupsRequest>(
  {
    parentGroupName: s.optional(s.string()),
    thingGroupProperties: s.optional(s.lazy(() => thingGroupPropertiesSchema)),
    tags: s.optional(s.array(s.lazy(() => tagSchema))),
  },
  { additionalProperties: s.json() },
);
