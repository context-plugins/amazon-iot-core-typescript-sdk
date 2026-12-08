import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { statusAuthorizerRequestSchema, type StatusAuthorizerRequest } from "./status-authorizer-request.js";
import { tagSchema, type Tag } from "./tag.js";

export type AuthorizerRequest = {
  /** The ARN of the authorizer's Lambda function. */
  authorizerFunctionArn: string;
  /** The name of the token key used to extract the token from the HTTP headers. */
  tokenKeyName?: string;
  /**
   * The public keys used to verify the digital signature returned by your custom authentication
   * service.
   */
  tokenSigningPublicKeys?: Record<string, string>;
  /** The status of the create authorizer request. */
  status?: StatusAuthorizerRequest;
  /**
   * Metadata which can be used to manage the custom authorizer. For URI Request parameters use
   * format: ...key1=value1&key2=value2... For the CLI command-line parameter use format: &&tags
   * "key1=value1&key2=value2..." For the cli-input-json file use format: "tags":
   * "key1=value1&key2=value2..."
   */
  tags?: Tag[];
  /** Specifies whether IoT validates the token signature in an authorization request. */
  signingDisabled?: boolean;
  /**
   * When true, the result from the authorizer’s Lambda function is cached for clients that use
   * persistent HTTP connections. The results are cached for the time specified by the Lambda
   * function in refreshAfterInSeconds. This value does not affect authorization of clients that use
   * MQTT connections. The default value is false.
   */
  enableCachingForHttp?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const authorizerRequestSchema: Schema<AuthorizerRequest> = s.object<AuthorizerRequest>(
  {
    authorizerFunctionArn: s.string(),
    tokenKeyName: s.optional(s.string()),
    tokenSigningPublicKeys: s.optional(s.record(s.string(), s.string())),
    status: s.optional(s.lazy(() => statusAuthorizerRequestSchema)),
    tags: s.optional(s.array(s.lazy(() => tagSchema))),
    signingDisabled: s.optional(s.boolean()),
    enableCachingForHttp: s.optional(s.boolean()),
  },
  { additionalProperties: s.json() },
);
