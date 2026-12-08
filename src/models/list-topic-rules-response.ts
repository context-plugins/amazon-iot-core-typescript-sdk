import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { topicRuleListItemSchema, type TopicRuleListItem } from "./topic-rule-list-item.js";

export type ListTopicRulesResponse = {
  /** The rules. */
  rules?: TopicRuleListItem[];
  /**
   * The token to use to get the next set of results, or null if there are no additional results.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listTopicRulesResponseSchema: Schema<ListTopicRulesResponse> = s.object<ListTopicRulesResponse>(
  {
    rules: s.optional(s.array(s.lazy(() => topicRuleListItemSchema))),
    nextToken: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
