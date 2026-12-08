import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { thingGroupPropertiesSchema, type ThingGroupProperties } from "./thing-group-properties.js";

export type ThingGroupsRequestUpdateThingGroup = {
  thingGroupProperties: ThingGroupProperties;
  /**
   * The expected version of the thing group. If this does not match the version of the thing group
   * being updated, the update will fail.
   */
  expectedVersion?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const thingGroupsRequestUpdateThingGroupSchema: Schema<ThingGroupsRequestUpdateThingGroup> =
  s.object<ThingGroupsRequestUpdateThingGroup>(
    {
      thingGroupProperties: thingGroupPropertiesSchema,
      expectedVersion: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
