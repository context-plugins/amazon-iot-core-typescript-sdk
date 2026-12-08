import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { explicitDenySchema, type ExplicitDeny } from "./explicit-deny.js";
import { implicitDenySchema, type ImplicitDeny } from "./implicit-deny.js";

export type Denied = {
  implicitDeny?: ImplicitDeny;
  explicitDeny?: ExplicitDeny;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deniedSchema: Schema<Denied> = s.object<Denied>(
  {
    implicitDeny: s.optional(s.lazy(() => implicitDenySchema)),
    explicitDeny: s.optional(s.lazy(() => explicitDenySchema)),
  },
  { additionalProperties: s.json() },
);
