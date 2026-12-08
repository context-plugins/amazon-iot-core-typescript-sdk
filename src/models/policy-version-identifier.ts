import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PolicyVersionIdentifier = {
  /** The name of the policy. */
  policyName?: string;
  /** The ID of the version of the policy associated with the resource. */
  policyVersionId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const policyVersionIdentifierSchema: Schema<PolicyVersionIdentifier> =
  s.object<PolicyVersionIdentifier>(
    {
      policyName: s.optional(s.string()),
      policyVersionId: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
