import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { multicastGroupSchema, type MulticastGroup } from "./multicast-group.js";

export type ListMulticastGroupsResponse = {
  /**
   * To retrieve the next set of results, the nextToken value from a previous response; otherwise
   * null to receive the first set of results.
   */
  nextToken?: string;
  multicastGroupList?: MulticastGroup[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listMulticastGroupsResponseSchema: Schema<ListMulticastGroupsResponse> =
  s.object<ListMulticastGroupsResponse>(
    {
      nextToken: s.optional(s.string()),
      multicastGroupList: s.optional(s.array(s.lazy(() => multicastGroupSchema))),
      _keysMap: {
        nextToken: "NextToken",
        multicastGroupList: "MulticastGroupList",
      },
    },
    { additionalProperties: s.json() },
  );
