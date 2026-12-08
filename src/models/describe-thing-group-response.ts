import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusAwsIoTThingGroupsApiSchema,
  type StatusAwsIoTThingGroupsApi,
} from "./status-aws-io-tthing-groups-api.js";
import { thingGroupMetadataSchema, type ThingGroupMetadata } from "./thing-group-metadata.js";
import { thingGroupPropertiesSchema, type ThingGroupProperties } from "./thing-group-properties.js";

export type DescribeThingGroupResponse = {
  /** The name of the thing group. */
  thingGroupName?: string;
  /** The thing group ID. */
  thingGroupId?: string;
  /** The thing group ARN. */
  thingGroupArn?: string;
  /** The version of the thing group. */
  version?: number;
  thingGroupProperties?: ThingGroupProperties;
  thingGroupMetadata?: ThingGroupMetadata;
  /** The dynamic thing group index name. */
  indexName?: string;
  /** The dynamic thing group search query string. */
  queryString?: string;
  /** The dynamic thing group query version. */
  queryVersion?: string;
  /** The dynamic thing group status. */
  status?: StatusAwsIoTThingGroupsApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeThingGroupResponseSchema: Schema<DescribeThingGroupResponse> =
  s.object<DescribeThingGroupResponse>(
    {
      thingGroupName: s.optional(s.string()),
      thingGroupId: s.optional(s.string()),
      thingGroupArn: s.optional(s.string()),
      version: s.optional(s.int()),
      thingGroupProperties: s.optional(s.lazy(() => thingGroupPropertiesSchema)),
      thingGroupMetadata: s.optional(s.lazy(() => thingGroupMetadataSchema)),
      indexName: s.optional(s.string()),
      queryString: s.optional(s.string()),
      queryVersion: s.optional(s.string()),
      status: s.optional(s.lazy(() => statusAwsIoTThingGroupsApiSchema)),
    },
    { additionalProperties: s.json() },
  );
