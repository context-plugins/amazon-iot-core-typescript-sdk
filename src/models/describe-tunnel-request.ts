import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DescribeTunnelRequest = {
  /** The tunnel to describe. */
  tunnelId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeTunnelRequestSchema: Schema<DescribeTunnelRequest> = s.object<DescribeTunnelRequest>(
  {
    tunnelId: s.string(),
  },
  { additionalProperties: s.json() },
);
