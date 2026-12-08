import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { disconnectReasonSchema, type DisconnectReason } from "./disconnect-reason.js";

export type GetThingConnectivityDataResponse = {
  /** The name of your IoT thing. */
  thingName?: string;
  /** A Boolean that indicates the connectivity status. */
  connected?: boolean;
  /** The timestamp of when the device connected or disconnected. */
  timestamp?: Date;
  /** The reason that the client is disconnected. */
  disconnectReason?: DisconnectReason;
  /** The IP address of the client that initiated the connection. */
  sourceIp?: string;
  /** The client's source port. */
  sourcePort?: number;
  /** The IP address of the Amazon Web Services IoT Core endpoint that the client connected to. */
  targetIp?: string;
  /** The port number of the Amazon Web Services IoT Core endpoint that the client connected to. */
  targetPort?: number;
  /**
   * The ID of the VPC endpoint. Present for clients connected to Amazon Web Services IoT Core via a
   * VPC endpoint.
   */
  vpcEndpointId?: string;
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

export const getThingConnectivityDataResponseSchema: Schema<GetThingConnectivityDataResponse> =
  s.object<GetThingConnectivityDataResponse>(
    {
      thingName: s.optional(s.string()),
      connected: s.optional(s.boolean()),
      timestamp: s.optional(s.dateTime()),
      disconnectReason: s.optional(s.lazy(() => disconnectReasonSchema)),
      sourceIp: s.optional(s.string()),
      sourcePort: s.optional(s.int()),
      targetIp: s.optional(s.string()),
      targetPort: s.optional(s.int()),
      vpcEndpointId: s.optional(s.string()),
      keepAliveDuration: s.optional(s.int()),
      cleanSession: s.optional(s.boolean()),
      sessionExpiry: s.optional(s.int()),
      clientId: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
