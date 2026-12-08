import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tunnelSchema, type Tunnel } from "./tunnel.js";

export type DescribeTunnelResponse = {
  tunnel?: Tunnel;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeTunnelResponseSchema: Schema<DescribeTunnelResponse> = s.object<DescribeTunnelResponse>(
  {
    tunnel: s.optional(s.lazy(() => tunnelSchema)),
  },
  { additionalProperties: s.json() },
);
