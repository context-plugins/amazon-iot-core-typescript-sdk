import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Policy = {
  /** The policy name. */
  policyName?: string;
  /** The policy ARN. */
  policyArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const policySchema: Schema<Policy> = s.object<Policy>(
  {
    policyName: s.optional(s.string()),
    policyArn: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
