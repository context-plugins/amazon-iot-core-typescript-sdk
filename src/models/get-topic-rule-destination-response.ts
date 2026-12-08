import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { topicRuleDestinationSchema, type TopicRuleDestination } from "./topic-rule-destination.js";

export type GetTopicRuleDestinationResponse = {
  topicRuleDestination?: TopicRuleDestination;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getTopicRuleDestinationResponseSchema: Schema<GetTopicRuleDestinationResponse> =
  s.object<GetTopicRuleDestinationResponse>(
    {
      topicRuleDestination: s.optional(s.lazy(() => topicRuleDestinationSchema)),
    },
    { additionalProperties: s.json() },
  );
