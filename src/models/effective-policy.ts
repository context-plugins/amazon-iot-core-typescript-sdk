import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type EffectivePolicy = {
  /** The policy name. */
  policyName?: string;
  /** The policy ARN. */
  policyArn?: string;
  /** The IAM policy document. */
  policyDocument?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const effectivePolicySchema: Schema<EffectivePolicy> = s.object<EffectivePolicy>(
  {
    policyName: s.optional(s.string()),
    policyArn: s.optional(s.string()),
    policyDocument: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
