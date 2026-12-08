import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { policySchema, type Policy } from "./policy.js";

export type ListAttachedPoliciesResponse = {
  /** The policies. */
  policies?: Policy[];
  /** The token to retrieve the next set of results, or ``null`` if there are no more results. */
  nextMarker?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listAttachedPoliciesResponseSchema: Schema<ListAttachedPoliciesResponse> =
  s.object<ListAttachedPoliciesResponse>(
    {
      policies: s.optional(s.array(s.lazy(() => policySchema))),
      nextMarker: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
