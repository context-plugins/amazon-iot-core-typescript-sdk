import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tunnelSummarySchema, type TunnelSummary } from "./tunnel-summary.js";

export type ListTunnelsResponse = {
  /** A short description of the tunnels in an Amazon Web Services account. */
  tunnelSummaries?: TunnelSummary[];
  /**
   * The token to use to get the next set of results, or null if there are no additional results.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listTunnelsResponseSchema: Schema<ListTunnelsResponse> = s.object<ListTunnelsResponse>(
  {
    tunnelSummaries: s.optional(s.array(s.lazy(() => tunnelSummarySchema))),
    nextToken: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
