import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ThingConnectivity = {
  /**
   * True if the thing is connected to the Amazon Web Services IoT Core service; false if it is not
   * connected.
   */
  connected?: boolean;
  /** The epoch time (in milliseconds) when the thing last connected or disconnected. */
  timestamp?: number;
  /** The reason that the client is disconnected. */
  disconnectReason?: string;
  /**
   * The keep-alive interval in seconds that the client specified when establishing the connection.
   */
  keepAliveDuration?: number;
  /** Indicates whether the client is using a clean session. Returns true for clean sessions. */
  cleanSession?: boolean;
  /**
   * The session expiry interval in seconds for the MQTT client connection. This value indicates how
   * long the session will remain active after the client disconnects.
   */
  sessionExpiry?: number;
  /** The unique identifier of the MQTT client. */
  clientId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const thingConnectivitySchema: Schema<ThingConnectivity> = s.object<ThingConnectivity>(
  {
    connected: s.optional(s.boolean()),
    timestamp: s.optional(s.int()),
    disconnectReason: s.optional(s.string()),
    keepAliveDuration: s.optional(s.int()),
    cleanSession: s.optional(s.boolean()),
    sessionExpiry: s.optional(s.int()),
    clientId: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
