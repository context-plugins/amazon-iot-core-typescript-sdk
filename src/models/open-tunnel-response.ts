import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type OpenTunnelResponse = {
  /** A unique alpha-numeric tunnel ID. */
  tunnelId?: string;
  /** The Amazon Resource Name for the tunnel. */
  tunnelArn?: string;
  /** The access token the source local proxy uses to connect to IoT Secure Tunneling. */
  sourceAccessToken?: string;
  /** The access token the destination local proxy uses to connect to IoT Secure Tunneling. */
  destinationAccessToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const openTunnelResponseSchema: Schema<OpenTunnelResponse> = s.object<OpenTunnelResponse>(
  {
    tunnelId: s.optional(s.string()),
    tunnelArn: s.optional(s.string()),
    sourceAccessToken: s.optional(s.string()),
    destinationAccessToken: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
