import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { policyVersionSchema, type PolicyVersion } from "./policy-version.js";

export type ListPolicyVersionsResponse = {
  /** The policy versions. */
  policyVersions?: PolicyVersion[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listPolicyVersionsResponseSchema: Schema<ListPolicyVersionsResponse> =
  s.object<ListPolicyVersionsResponse>(
    {
      policyVersions: s.optional(s.array(s.lazy(() => policyVersionSchema))),
    },
    { additionalProperties: s.json() },
  );
