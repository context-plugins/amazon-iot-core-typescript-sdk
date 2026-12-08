import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { policySchema, type Policy } from "./policy.js";

export type ImplicitDeny = {
  /**
   * Policies that don't contain a matching allow or deny statement for the specified action on the
   * specified resource.
   */
  policies?: Policy[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const implicitDenySchema: Schema<ImplicitDeny> = s.object<ImplicitDeny>(
  {
    policies: s.optional(s.array(s.lazy(() => policySchema))),
  },
  { additionalProperties: s.json() },
);
