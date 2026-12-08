import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { allowedSchema, type Allowed } from "./allowed.js";
import { authDecisionSchema, type AuthDecision } from "./auth-decision.js";
import { authInfoSchema, type AuthInfo } from "./auth-info.js";
import { deniedSchema, type Denied } from "./denied.js";

export type AuthResult = {
  authInfo?: AuthInfo;
  allowed?: Allowed;
  denied?: Denied;
  /**
   * The final authorization decision of this scenario. Multiple statements are taken into account
   * when determining the authorization decision. An explicit deny statement can override multiple
   * allow statements.
   */
  authDecision?: AuthDecision;
  /** Contains any missing context values found while evaluating policy. */
  missingContextValues?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const authResultSchema: Schema<AuthResult> = s.object<AuthResult>(
  {
    authInfo: s.optional(s.lazy(() => authInfoSchema)),
    allowed: s.optional(s.lazy(() => allowedSchema)),
    denied: s.optional(s.lazy(() => deniedSchema)),
    authDecision: s.optional(s.lazy(() => authDecisionSchema)),
    missingContextValues: s.optional(s.array(s.string())),
  },
  { additionalProperties: s.json() },
);
