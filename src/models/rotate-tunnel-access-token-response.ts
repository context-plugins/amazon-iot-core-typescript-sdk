import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RotateTunnelAccessTokenResponse = {
  /** The Amazon Resource Name for the tunnel. */
  tunnelArn?: string;
  /**
   * The client access token that the source local proxy uses to connect to IoT Secure Tunneling.
   */
  sourceAccessToken?: string;
  /**
   * The client access token that the destination local proxy uses to connect to IoT Secure
   * Tunneling.
   */
  destinationAccessToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const rotateTunnelAccessTokenResponseSchema: Schema<RotateTunnelAccessTokenResponse> =
  s.object<RotateTunnelAccessTokenResponse>(
    {
      tunnelArn: s.optional(s.string()),
      sourceAccessToken: s.optional(s.string()),
      destinationAccessToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
