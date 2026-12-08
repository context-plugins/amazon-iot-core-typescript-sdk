import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { policySchema, type Policy } from "./policy.js";

export type ExplicitDeny = {
  /** The policies that denied the authorization. */
  policies?: Policy[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const explicitDenySchema: Schema<ExplicitDeny> = s.object<ExplicitDeny>(
  {
    policies: s.optional(s.array(s.lazy(() => policySchema))),
  },
  { additionalProperties: s.json() },
);
