import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusAuthorizerRequestUpdateAuthorizerSchema,
  type StatusAuthorizerRequestUpdateAuthorizer,
} from "./status-authorizer-request-update-authorizer.js";

export type AuthorizerRequestUpdateAuthorizer = {
  /** The ARN of the authorizer's Lambda function. */
  authorizerFunctionArn?: string;
  /** The key used to extract the token from the HTTP headers. */
  tokenKeyName?: string;
  /** The public keys used to verify the token signature. */
  tokenSigningPublicKeys?: Record<string, string>;
  /** The status of the update authorizer request. */
  status?: StatusAuthorizerRequestUpdateAuthorizer;
  /**
   * When true, the result from the authorizer’s Lambda function is cached for the time specified in
   * refreshAfterInSeconds. The cached result is used while the device reuses the same HTTP
   * connection.
   */
  enableCachingForHttp?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const authorizerRequestUpdateAuthorizerSchema: Schema<AuthorizerRequestUpdateAuthorizer> =
  s.object<AuthorizerRequestUpdateAuthorizer>(
    {
      authorizerFunctionArn: s.optional(s.string()),
      tokenKeyName: s.optional(s.string()),
      tokenSigningPublicKeys: s.optional(s.record(s.string(), s.string())),
      status: s.optional(s.lazy(() => statusAuthorizerRequestUpdateAuthorizerSchema)),
      enableCachingForHttp: s.optional(s.boolean()),
    },
    { additionalProperties: s.json() },
  );
