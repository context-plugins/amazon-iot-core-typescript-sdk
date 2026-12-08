import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { thingGroupPropertiesSchema, type ThingGroupProperties } from "./thing-group-properties.js";

export type DynamicThingGroupsRequestUpdateDynamicThingGroup = {
  thingGroupProperties: ThingGroupProperties;
  /** The expected version of the dynamic thing group to update. */
  expectedVersion?: number;
  /** The dynamic thing group index to update. Currently one index is supported: AWS_Things. */
  indexName?: string;
  /** The dynamic thing group search query string to update. */
  queryString?: string;
  /**
   * The dynamic thing group query version to update. Currently one query version is supported:
   * "2017-09-30". If not specified, the query version defaults to this value.
   */
  queryVersion?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dynamicThingGroupsRequestUpdateDynamicThingGroupSchema: Schema<DynamicThingGroupsRequestUpdateDynamicThingGroup> =
  s.object<DynamicThingGroupsRequestUpdateDynamicThingGroup>(
    {
      thingGroupProperties: thingGroupPropertiesSchema,
      expectedVersion: s.optional(s.int()),
      indexName: s.optional(s.string()),
      queryString: s.optional(s.string()),
      queryVersion: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
