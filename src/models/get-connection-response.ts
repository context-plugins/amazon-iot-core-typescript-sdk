import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetConnectionResponse = {
  /**
   * The connection state of the client. Returns true if the client is currently connected, or false
   * if the client is not connected.
   */
  connected?: boolean;
  /** The name of the thing associated with the principal of the MQTT client, if applicable. */
  thingName?: string;
  /**
   * Indicates whether the client is using a clean session. Returns true for clean sessions or false
   * for persistent sessions.
   */
  cleanSession?: boolean;
  /** The IP address of the client that initiated the connection. */
  sourceIp?: string;
  /** The client's source port. */
  sourcePort?: number;
  /**
   * The IP address of the Amazon Web Services IoT Core endpoint that the client connected to. For
   * clients connected to VPC endpoints, this is the private IP address of the network interface the
   * client is connected to.
   */
  targetIp?: string;
  /** The port number of the Amazon Web Services IoT Core endpoint that the client connected to. */
  targetPort?: number;
  /**
   * The keep-alive interval in seconds that the client specified when establishing the connection.
   */
  keepAliveDuration?: number;
  /**
   * Unix timestamp (in milliseconds) indicating when the client connected. Present only when
   * connected is true.
   */
  connectedSince?: number;
  /**
   * Unix timestamp (in milliseconds) indicating when the client disconnected. Present only when
   * connected is false. This information is available for 30 minutes after the client disconnects.
   */
  disconnectedSince?: number;
  /**
   * The reason for the last disconnection, if the client is currently disconnected. See the
   * developer guide for valid disconnect reasons.
   */
  disconnectReason?: string;
  /**
   * The session expiry interval in seconds for the MQTT client connection. This is configured by
   * the user. This value indicates how long the session will remain active after the client
   * disconnects.
   */
  sessionExpiry?: number;
  /**
   * The unique identifier of the MQTT client. This is the same client ID that was used when the
   * client established the connection.
   */
  clientId?: string;
  /** The ID of the VPC endpoint. Present for clients connected to IoT Core via a VPC endpoint. */
  vpcEndpointId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getConnectionResponseSchema: Schema<GetConnectionResponse> = s.object<GetConnectionResponse>(
  {
    connected: s.optional(s.boolean()),
    thingName: s.optional(s.string()),
    cleanSession: s.optional(s.boolean()),
    sourceIp: s.optional(s.string()),
    sourcePort: s.optional(s.int()),
    targetIp: s.optional(s.string()),
    targetPort: s.optional(s.int()),
    keepAliveDuration: s.optional(s.int()),
    connectedSince: s.optional(s.int()),
    disconnectedSince: s.optional(s.int()),
    disconnectReason: s.optional(s.string()),
    sessionExpiry: s.optional(s.int()),
    clientId: s.optional(s.string()),
    vpcEndpointId: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
