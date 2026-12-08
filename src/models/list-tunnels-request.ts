import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListTunnelsRequest = {
  /** The name of the IoT thing associated with the destination device. */
  thingName?: string;
  /** The maximum number of results to return at once. */
  maxResults?: number;
  /**
   * To retrieve the next set of results, the nextToken value from a previous response; otherwise
   * null to receive the first set of results.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listTunnelsRequestSchema: Schema<ListTunnelsRequest> = s.object<ListTunnelsRequest>(
  {
    thingName: s.optional(s.string()),
    maxResults: s.optional(s.int()),
    nextToken: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
