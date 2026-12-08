import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { batchConfigSchema, type BatchConfig } from "./batch-config.js";
import { httpActionHeaderSchema, type HttpActionHeader } from "./http-action-header.js";
import { httpAuthorizationSchema, type HttpAuthorization } from "./http-authorization.js";

export type HttpAction = {
  /**
   * The endpoint URL. If substitution templates are used in the URL, you must also specify a
   * confirmationUrl. If this is a new destination, a new TopicRuleDestination is created if
   * possible.
   */
  url: string;
  /**
   * The URL to which IoT sends a confirmation message. The value of the confirmation URL must be a
   * prefix of the endpoint URL. If you do not specify a confirmation URL IoT uses the endpoint URL
   * as the confirmation URL. If you use substitution templates in the confirmationUrl, you must
   * create and enable topic rule destinations that match each possible value of the substitution
   * template before traffic is allowed to your endpoint URL.
   */
  confirmationUrl?: string;
  /** The HTTP headers to send with the message data. */
  headers?: HttpActionHeader[];
  auth?: HttpAuthorization;
  /**
   * Whether to process the HTTP action messages into a single request. Value can be true or false.
   */
  enableBatching?: boolean;
  batchConfig?: BatchConfig;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const httpActionSchema: Schema<HttpAction> = s.object<HttpAction>(
  {
    url: s.string(),
    confirmationUrl: s.optional(s.string()),
    headers: s.optional(s.array(s.lazy(() => httpActionHeaderSchema))),
    auth: s.optional(s.lazy(() => httpAuthorizationSchema)),
    enableBatching: s.optional(s.boolean()),
    batchConfig: s.optional(s.lazy(() => batchConfigSchema)),
  },
  { additionalProperties: s.json() },
);
