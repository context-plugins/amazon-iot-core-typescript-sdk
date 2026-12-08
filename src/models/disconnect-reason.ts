import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The reason that the client is disconnected. */
export const DisconnectReason = {
  AuthError: "AUTH_ERROR",
  ClientInitiatedDisconnect: "CLIENT_INITIATED_DISCONNECT",
  ClientError: "CLIENT_ERROR",
  ConnectionLost: "CONNECTION_LOST",
  DuplicateClientid: "DUPLICATE_CLIENTID",
  ForbiddenAccess: "FORBIDDEN_ACCESS",
  MqttKeepAliveTimeout: "MQTT_KEEP_ALIVE_TIMEOUT",
  ServerError: "SERVER_ERROR",
  ServerInitiatedDisconnect: "SERVER_INITIATED_DISCONNECT",
  ApiInitiatedDisconnect: "API_INITIATED_DISCONNECT",
  Throttled: "THROTTLED",
  WebsocketTtlExpiration: "WEBSOCKET_TTL_EXPIRATION",
  CustomauthTtlExpiration: "CUSTOMAUTH_TTL_EXPIRATION",
  Unknown: "UNKNOWN",
  None: "NONE",
} as const;
export type DisconnectReason = (typeof DisconnectReason)[keyof typeof DisconnectReason] | (string & {});

export const disconnectReasonSchema: EnumSchema<DisconnectReason> =
  s.enumOf<DisconnectReason>(DisconnectReason);
