import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetPolicyVersionResponse = {
  /** The policy ARN. */
  policyArn?: string;
  /** The policy name. */
  policyName?: string;
  /** The JSON document that describes the policy. */
  policyDocument?: string;
  /** The policy version ID. */
  policyVersionId?: string;
  /** Specifies whether the policy version is the default. */
  isDefaultVersion?: boolean;
  /** The date the policy was created. */
  creationDate?: Date;
  /** The date the policy was last modified. */
  lastModifiedDate?: Date;
  /** The generation ID of the policy version. */
  generationId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getPolicyVersionResponseSchema: Schema<GetPolicyVersionResponse> =
  s.object<GetPolicyVersionResponse>(
    {
      policyArn: s.optional(s.string()),
      policyName: s.optional(s.string()),
      policyDocument: s.optional(s.string()),
      policyVersionId: s.optional(s.string()),
      isDefaultVersion: s.optional(s.boolean()),
      creationDate: s.optional(s.dateTime()),
      lastModifiedDate: s.optional(s.dateTime()),
      generationId: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
