import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { groupNameAndArnSchema, type GroupNameAndArn } from "./group-name-and-arn.js";

export type ThingGroupMetadata = {
  /** The parent thing group name. */
  parentGroupName?: string;
  /** The root parent thing group. */
  rootToParentThingGroups?: GroupNameAndArn[];
  /** The UNIX timestamp of when the thing group was created. */
  creationDate?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const thingGroupMetadataSchema: Schema<ThingGroupMetadata> = s.object<ThingGroupMetadata>(
  {
    parentGroupName: s.optional(s.string()),
    rootToParentThingGroups: s.optional(s.array(s.lazy(() => groupNameAndArnSchema))),
    creationDate: s.optional(s.dateTime()),
  },
  { additionalProperties: s.json() },
);
