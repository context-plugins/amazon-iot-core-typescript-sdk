import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { downlinkQueueMessageSchema, type DownlinkQueueMessage } from "./downlink-queue-message.js";

export type ListQueuedMessagesResponse = {
  /**
   * To retrieve the next set of results, the nextToken value from a previous response; otherwise
   * null to receive the first set of results.
   */
  nextToken?: string;
  /** The messages in the downlink queue. */
  downlinkQueueMessagesList?: DownlinkQueueMessage[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listQueuedMessagesResponseSchema: Schema<ListQueuedMessagesResponse> =
  s.object<ListQueuedMessagesResponse>(
    {
      nextToken: s.optional(s.string()),
      downlinkQueueMessagesList: s.optional(s.array(s.lazy(() => downlinkQueueMessageSchema))),
      _keysMap: {
        nextToken: "NextToken",
        downlinkQueueMessagesList: "DownlinkQueueMessagesList",
      },
    },
    { additionalProperties: s.json() },
  );
