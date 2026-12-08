import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { httpContextSchema, type HttpContext } from "./http-context.js";
import { mqttContextSchema, type MqttContext } from "./mqtt-context.js";
import { tlsContextSchema, type TlsContext } from "./tls-context.js";

export type AuthorizerTestRequest = {
  /** The token returned by your custom authentication service. */
  token?: string;
  /**
   * The signature made with the token and your custom authentication service's private key. This
   * value must be Base-64-encoded.
   */
  tokenSignature?: string;
  httpContext?: HttpContext;
  mqttContext?: MqttContext;
  tlsContext?: TlsContext;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const authorizerTestRequestSchema: Schema<AuthorizerTestRequest> = s.object<AuthorizerTestRequest>(
  {
    token: s.optional(s.string()),
    tokenSignature: s.optional(s.string()),
    httpContext: s.optional(s.lazy(() => httpContextSchema)),
    mqttContext: s.optional(s.lazy(() => mqttContextSchema)),
    tlsContext: s.optional(s.lazy(() => tlsContextSchema)),
  },
  { additionalProperties: s.json() },
);
