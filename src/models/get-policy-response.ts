import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetPolicyResponse = {
  /** The policy name. */
  policyName?: string;
  /** The policy ARN. */
  policyArn?: string;
  /** The JSON document that describes the policy. */
  policyDocument?: string;
  /** The default policy version ID. */
  defaultVersionId?: string;
  /** The date the policy was created. */
  creationDate?: Date;
  /** The date the policy was last modified. */
  lastModifiedDate?: Date;
  /** The generation ID of the policy. */
  generationId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getPolicyResponseSchema: Schema<GetPolicyResponse> = s.object<GetPolicyResponse>(
  {
    policyName: s.optional(s.string()),
    policyArn: s.optional(s.string()),
    policyDocument: s.optional(s.string()),
    defaultVersionId: s.optional(s.string()),
    creationDate: s.optional(s.dateTime()),
    lastModifiedDate: s.optional(s.dateTime()),
    generationId: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
