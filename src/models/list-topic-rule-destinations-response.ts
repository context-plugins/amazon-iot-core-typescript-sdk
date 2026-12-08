import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  topicRuleDestinationSummarySchema,
  type TopicRuleDestinationSummary,
} from "./topic-rule-destination-summary.js";

export type ListTopicRuleDestinationsResponse = {
  /** Information about a topic rule destination. */
  destinationSummaries?: TopicRuleDestinationSummary[];
  /**
   * The token to use to get the next set of results, or null if there are no additional results.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listTopicRuleDestinationsResponseSchema: Schema<ListTopicRuleDestinationsResponse> =
  s.object<ListTopicRuleDestinationsResponse>(
    {
      destinationSummaries: s.optional(s.array(s.lazy(() => topicRuleDestinationSummarySchema))),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
