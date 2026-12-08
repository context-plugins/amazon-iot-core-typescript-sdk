import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { apiTunnelingIotTagSchema, type ApiTunnelingIotTag } from "./api-tunneling-iot-tag.js";
import {
  apiTunnelingIotTimeoutConfigSchema,
  type ApiTunnelingIotTimeoutConfig,
} from "./api-tunneling-iot-timeout-config.js";
import { connectionStateSchema, type ConnectionState } from "./connection-state.js";
import { destinationConfigSchema, type DestinationConfig } from "./destination-config.js";
import { statusOpenSchema, type StatusOpen } from "./status-open.js";

export type Tunnel = {
  /** A unique alpha-numeric ID that identifies a tunnel. */
  tunnelId?: string;
  /** The Amazon Resource Name (ARN) of a tunnel. */
  tunnelArn?: string;
  /** The status of a tunnel. Valid values are: Open and Closed. */
  status?: StatusOpen;
  sourceConnectionState?: ConnectionState;
  destinationConnectionState?: ConnectionState;
  /** A description of the tunnel. */
  description?: string;
  destinationConfig?: DestinationConfig;
  timeoutConfig?: ApiTunnelingIotTimeoutConfig;
  /** A list of tag metadata associated with the secure tunnel. */
  tags?: ApiTunnelingIotTag[];
  /** The time when the tunnel was created. */
  createdAt?: Date;
  /** The last time the tunnel was updated. */
  lastUpdatedAt?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const tunnelSchema: Schema<Tunnel> = s.object<Tunnel>(
  {
    tunnelId: s.optional(s.string()),
    tunnelArn: s.optional(s.string()),
    status: s.optional(s.lazy(() => statusOpenSchema)),
    sourceConnectionState: s.optional(s.lazy(() => connectionStateSchema)),
    destinationConnectionState: s.optional(s.lazy(() => connectionStateSchema)),
    description: s.optional(s.string()),
    destinationConfig: s.optional(s.lazy(() => destinationConfigSchema)),
    timeoutConfig: s.optional(s.lazy(() => apiTunnelingIotTimeoutConfigSchema)),
    tags: s.optional(s.array(s.lazy(() => apiTunnelingIotTagSchema))),
    createdAt: s.optional(s.dateTime()),
    lastUpdatedAt: s.optional(s.dateTime()),
  },
  { additionalProperties: s.json() },
);
