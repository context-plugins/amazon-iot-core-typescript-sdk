import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusAwsIoTAuthorizerApiSchema,
  type StatusAwsIoTAuthorizerApi,
} from "./status-aws-io-tauthorizer-api.js";

export type AuthorizerDescription = {
  /** The authorizer name. */
  authorizerName?: string;
  /** The authorizer ARN. */
  authorizerArn?: string;
  /** The authorizer's Lambda function ARN. */
  authorizerFunctionArn?: string;
  /** The key used to extract the token from the HTTP headers. */
  tokenKeyName?: string;
  /**
   * The public keys used to validate the token signature returned by your custom authentication
   * service.
   */
  tokenSigningPublicKeys?: Record<string, string>;
  /** The status of the authorizer. */
  status?: StatusAwsIoTAuthorizerApi;
  /** The UNIX timestamp of when the authorizer was created. */
  creationDate?: Date;
  /** The UNIX timestamp of when the authorizer was last updated. */
  lastModifiedDate?: Date;
  /** Specifies whether IoT validates the token signature in an authorization request. */
  signingDisabled?: boolean;
  /**
   * When true, the result from the authorizer’s Lambda function is cached for the time specified in
   * refreshAfterInSeconds. The cached result is used while the device reuses the same HTTP
   * connection.
   */
  enableCachingForHttp?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const authorizerDescriptionSchema: Schema<AuthorizerDescription> = s.object<AuthorizerDescription>(
  {
    authorizerName: s.optional(s.string()),
    authorizerArn: s.optional(s.string()),
    authorizerFunctionArn: s.optional(s.string()),
    tokenKeyName: s.optional(s.string()),
    tokenSigningPublicKeys: s.optional(s.record(s.string(), s.string())),
    status: s.optional(s.lazy(() => statusAwsIoTAuthorizerApiSchema)),
    creationDate: s.optional(s.dateTime()),
    lastModifiedDate: s.optional(s.dateTime()),
    signingDisabled: s.optional(s.boolean()),
    enableCachingForHttp: s.optional(s.boolean()),
  },
  { additionalProperties: s.json() },
);
