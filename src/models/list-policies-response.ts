import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { policySchema, type Policy } from "./policy.js";

export type ListPoliciesResponse = {
  /** The descriptions of the policies. */
  policies?: Policy[];
  /** The marker for the next set of results, or null if there are no additional results. */
  nextMarker?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listPoliciesResponseSchema: Schema<ListPoliciesResponse> = s.object<ListPoliciesResponse>(
  {
    policies: s.optional(s.array(s.lazy(() => policySchema))),
    nextMarker: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
