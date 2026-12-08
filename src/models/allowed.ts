import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { policySchema, type Policy } from "./policy.js";

export type Allowed = {
  /** A list of policies that allowed the authentication. */
  policies?: Policy[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const allowedSchema: Schema<Allowed> = s.object<Allowed>(
  {
    policies: s.optional(s.array(s.lazy(() => policySchema))),
  },
  { additionalProperties: s.json() },
);
