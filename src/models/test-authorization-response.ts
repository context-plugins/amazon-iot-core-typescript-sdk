import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { authResultSchema, type AuthResult } from "./auth-result.js";

export type TestAuthorizationResponse = {
  /** The authentication results. */
  authResults?: AuthResult[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const testAuthorizationResponseSchema: Schema<TestAuthorizationResponse> =
  s.object<TestAuthorizationResponse>(
    {
      authResults: s.optional(s.array(s.lazy(() => authResultSchema))),
    },
    { additionalProperties: s.json() },
  );
