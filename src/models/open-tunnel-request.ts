import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { apiTunnelingIotTagSchema, type ApiTunnelingIotTag } from "./api-tunneling-iot-tag.js";
import {
  apiTunnelingIotTimeoutConfigSchema,
  type ApiTunnelingIotTimeoutConfig,
} from "./api-tunneling-iot-timeout-config.js";
import { destinationConfigSchema, type DestinationConfig } from "./destination-config.js";

export type OpenTunnelRequest = {
  /** A short text description of the tunnel. */
  description?: string;
  /** A collection of tag metadata. */
  tags?: ApiTunnelingIotTag[];
  destinationConfig?: DestinationConfig;
  timeoutConfig?: ApiTunnelingIotTimeoutConfig;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const openTunnelRequestSchema: Schema<OpenTunnelRequest> = s.object<OpenTunnelRequest>(
  {
    description: s.optional(s.string()),
    tags: s.optional(s.array(s.lazy(() => apiTunnelingIotTagSchema))),
    destinationConfig: s.optional(s.lazy(() => destinationConfigSchema)),
    timeoutConfig: s.optional(s.lazy(() => apiTunnelingIotTimeoutConfigSchema)),
  },
  { additionalProperties: s.json() },
);
