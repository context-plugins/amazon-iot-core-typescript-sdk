import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreatePolicyResponse = {
  /** The policy name. */
  policyName?: string;
  /** The policy ARN. */
  policyArn?: string;
  /** The JSON document that describes the policy. */
  policyDocument?: string;
  /** The policy version ID. */
  policyVersionId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createPolicyResponseSchema: Schema<CreatePolicyResponse> = s.object<CreatePolicyResponse>(
  {
    policyName: s.optional(s.string()),
    policyArn: s.optional(s.string()),
    policyDocument: s.optional(s.string()),
    policyVersionId: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
