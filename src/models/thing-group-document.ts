import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ThingGroupDocument = {
  /** The thing group name. */
  thingGroupName?: string;
  /** The thing group ID. */
  thingGroupId?: string;
  /** The thing group description. */
  thingGroupDescription?: string;
  /** The thing group attributes. */
  attributes?: Record<string, string>;
  /** Parent group names. */
  parentGroupNames?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const thingGroupDocumentSchema: Schema<ThingGroupDocument> = s.object<ThingGroupDocument>(
  {
    thingGroupName: s.optional(s.string()),
    thingGroupId: s.optional(s.string()),
    thingGroupDescription: s.optional(s.string()),
    attributes: s.optional(s.record(s.string(), s.string())),
    parentGroupNames: s.optional(s.array(s.string())),
  },
  { additionalProperties: s.json() },
);
