import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PolicyVersion = {
  /** The policy version ID. */
  versionId?: string;
  /** Specifies whether the policy version is the default. */
  isDefaultVersion?: boolean;
  /** The date and time the policy was created. */
  createDate?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const policyVersionSchema: Schema<PolicyVersion> = s.object<PolicyVersion>(
  {
    versionId: s.optional(s.string()),
    isDefaultVersion: s.optional(s.boolean()),
    createDate: s.optional(s.dateTime()),
  },
  { additionalProperties: s.json() },
);
