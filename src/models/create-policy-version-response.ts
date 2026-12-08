import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreatePolicyVersionResponse = {
  /** The policy ARN. */
  policyArn?: string;
  /** The JSON document that describes the policy. */
  policyDocument?: string;
  /** The policy version ID. */
  policyVersionId?: string;
  /** Specifies whether the policy version is the default. */
  isDefaultVersion?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createPolicyVersionResponseSchema: Schema<CreatePolicyVersionResponse> =
  s.object<CreatePolicyVersionResponse>(
    {
      policyArn: s.optional(s.string()),
      policyDocument: s.optional(s.string()),
      policyVersionId: s.optional(s.string()),
      isDefaultVersion: s.optional(s.boolean()),
    },
    { additionalProperties: s.json() },
  );
