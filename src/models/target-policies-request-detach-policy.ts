import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type TargetPoliciesRequestDetachPolicy = {
  /** The target from which the policy will be detached. */
  target: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const targetPoliciesRequestDetachPolicySchema: Schema<TargetPoliciesRequestDetachPolicy> =
  s.object<TargetPoliciesRequestDetachPolicy>(
    {
      target: s.string(),
    },
    { additionalProperties: s.json() },
  );
