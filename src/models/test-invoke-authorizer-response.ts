import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type TestInvokeAuthorizerResponse = {
  /** True if the token is authenticated, otherwise false. */
  isAuthenticated?: boolean;
  /** The principal ID. */
  principalId?: string;
  /** IAM policy documents. */
  policyDocuments?: string[];
  /** The number of seconds after which the temporary credentials are refreshed. */
  refreshAfterInSeconds?: number;
  /** The number of seconds after which the connection is terminated. */
  disconnectAfterInSeconds?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const testInvokeAuthorizerResponseSchema: Schema<TestInvokeAuthorizerResponse> =
  s.object<TestInvokeAuthorizerResponse>(
    {
      isAuthenticated: s.optional(s.boolean()),
      principalId: s.optional(s.string()),
      policyDocuments: s.optional(s.array(s.string())),
      refreshAfterInSeconds: s.optional(s.int()),
      disconnectAfterInSeconds: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
