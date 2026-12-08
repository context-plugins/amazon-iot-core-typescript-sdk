import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { retainedMessageSummarySchema, type RetainedMessageSummary } from "./retained-message-summary.js";

export type ListRetainedMessagesResponse = {
  /**
   * A summary list the account's retained messages. The information returned doesn't include the
   * message payloads of the retained messages.
   */
  retainedTopics?: RetainedMessageSummary[];
  /** The token for the next set of results, or null if there are no additional results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listRetainedMessagesResponseSchema: Schema<ListRetainedMessagesResponse> =
  s.object<ListRetainedMessagesResponse>(
    {
      retainedTopics: s.optional(s.array(s.lazy(() => retainedMessageSummarySchema))),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
