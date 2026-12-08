import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tagSchema, type Tag } from "./tag.js";
import { thingGroupPropertiesSchema, type ThingGroupProperties } from "./thing-group-properties.js";

export type DynamicThingGroupsRequest = {
  thingGroupProperties?: ThingGroupProperties;
  /** The dynamic thing group index name. Currently one index is supported: AWS_Things. */
  indexName?: string;
  /**
   * The dynamic thing group search query string. See Query Syntax for information about query
   * string syntax.
   */
  queryString: string;
  /**
   * The dynamic thing group query version. Currently one query version is supported: "2017-09-30".
   * If not specified, the query version defaults to this value.
   */
  queryVersion?: string;
  /** Metadata which can be used to manage the dynamic thing group. */
  tags?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dynamicThingGroupsRequestSchema: Schema<DynamicThingGroupsRequest> =
  s.object<DynamicThingGroupsRequest>(
    {
      thingGroupProperties: s.optional(s.lazy(() => thingGroupPropertiesSchema)),
      indexName: s.optional(s.string()),
      queryString: s.string(),
      queryVersion: s.optional(s.string()),
      tags: s.optional(s.array(s.lazy(() => tagSchema))),
    },
    { additionalProperties: s.json() },
  );
