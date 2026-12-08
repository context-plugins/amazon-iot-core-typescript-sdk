import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { statusOpenSchema, type StatusOpen } from "./status-open.js";

export type TunnelSummary = {
  /** The unique alpha-numeric identifier for the tunnel. */
  tunnelId?: string;
  /** The Amazon Resource Name of the tunnel. */
  tunnelArn?: string;
  /** The status of a tunnel. Valid values are: Open and Closed. */
  status?: StatusOpen;
  /** A description of the tunnel. */
  description?: string;
  /** The time the tunnel was created. */
  createdAt?: Date;
  /** The time the tunnel was last updated. */
  lastUpdatedAt?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const tunnelSummarySchema: Schema<TunnelSummary> = s.object<TunnelSummary>(
  {
    tunnelId: s.optional(s.string()),
    tunnelArn: s.optional(s.string()),
    status: s.optional(s.lazy(() => statusOpenSchema)),
    description: s.optional(s.string()),
    createdAt: s.optional(s.dateTime()),
    lastUpdatedAt: s.optional(s.dateTime()),
  },
  { additionalProperties: s.json() },
);
