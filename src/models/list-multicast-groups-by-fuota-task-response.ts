import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  multicastGroupByFuotaTaskSchema,
  type MulticastGroupByFuotaTask,
} from "./multicast-group-by-fuota-task.js";

export type ListMulticastGroupsByFuotaTaskResponse = {
  /**
   * To retrieve the next set of results, the nextToken value from a previous response; otherwise
   * null to receive the first set of results.
   */
  nextToken?: string;
  multicastGroupList?: MulticastGroupByFuotaTask[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listMulticastGroupsByFuotaTaskResponseSchema: Schema<ListMulticastGroupsByFuotaTaskResponse> =
  s.object<ListMulticastGroupsByFuotaTaskResponse>(
    {
      nextToken: s.optional(s.string()),
      multicastGroupList: s.optional(s.array(s.lazy(() => multicastGroupByFuotaTaskSchema))),
      _keysMap: {
        nextToken: "NextToken",
        multicastGroupList: "MulticastGroupList",
      },
    },
    { additionalProperties: s.json() },
  );
