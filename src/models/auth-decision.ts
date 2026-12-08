import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The final authorization decision of this scenario. Multiple statements are taken into account
 * when determining the authorization decision. An explicit deny statement can override multiple
 * allow statements.
 */
export const AuthDecision = {
  Allowed: "ALLOWED",
  ExplicitDeny: "EXPLICIT_DENY",
  ImplicitDeny: "IMPLICIT_DENY",
} as const;
export type AuthDecision = (typeof AuthDecision)[keyof typeof AuthDecision] | (string & {});

export const authDecisionSchema: EnumSchema<AuthDecision> = s.enumOf<AuthDecision>(AuthDecision);
