import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { clientModeSchema, type ClientMode } from "./client-mode.js";
import { destinationConfigSchema, type DestinationConfig } from "./destination-config.js";

export type RotateTunnelAccessTokenRequest = {
  /** The tunnel for which you want to rotate the access tokens. */
  tunnelId: string;
  /**
   * The mode of the client that will use the client token, which can be either the source or
   * destination, or both source and destination.
   */
  clientMode: ClientMode;
  destinationConfig?: DestinationConfig;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const rotateTunnelAccessTokenRequestSchema: Schema<RotateTunnelAccessTokenRequest> =
  s.object<RotateTunnelAccessTokenRequest>(
    {
      tunnelId: s.string(),
      clientMode: clientModeSchema,
      destinationConfig: s.optional(s.lazy(() => destinationConfigSchema)),
    },
    { additionalProperties: s.json() },
  );
