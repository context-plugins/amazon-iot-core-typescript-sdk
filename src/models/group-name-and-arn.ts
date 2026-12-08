import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GroupNameAndArn = {
  /** The group name. */
  groupName?: string;
  /** The group ARN. */
  groupArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const groupNameAndArnSchema: Schema<GroupNameAndArn> = s.object<GroupNameAndArn>(
  {
    groupName: s.optional(s.string()),
    groupArn: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
