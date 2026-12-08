import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CloseTunnelRequest = {
  /** The ID of the tunnel to close. */
  tunnelId: string;
  /** When set to true, IoT Secure Tunneling deletes the tunnel data immediately. */
  delete?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const closeTunnelRequestSchema: Schema<CloseTunnelRequest> = s.object<CloseTunnelRequest>(
  {
    tunnelId: s.string(),
    delete: s.optional(s.boolean()),
  },
  { additionalProperties: s.json() },
);
