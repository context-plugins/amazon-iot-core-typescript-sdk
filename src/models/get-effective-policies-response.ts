import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { effectivePolicySchema, type EffectivePolicy } from "./effective-policy.js";

export type GetEffectivePoliciesResponse = {
  /** The effective policies. */
  effectivePolicies?: EffectivePolicy[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getEffectivePoliciesResponseSchema: Schema<GetEffectivePoliciesResponse> =
  s.object<GetEffectivePoliciesResponse>(
    {
      effectivePolicies: s.optional(s.array(s.lazy(() => effectivePolicySchema))),
    },
    { additionalProperties: s.json() },
  );
