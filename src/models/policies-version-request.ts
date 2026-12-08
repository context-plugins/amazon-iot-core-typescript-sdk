import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PoliciesVersionRequest = {
  /**
   * The JSON document that describes the policy. Minimum length of 1. Maximum length of 2048,
   * excluding whitespace.
   */
  policyDocument: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const policiesVersionRequestSchema: Schema<PoliciesVersionRequest> = s.object<PoliciesVersionRequest>(
  {
    policyDocument: s.string(),
  },
  { additionalProperties: s.json() },
);
