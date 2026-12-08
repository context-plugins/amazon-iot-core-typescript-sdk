import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { topicRuleSchema, type TopicRule } from "./topic-rule.js";

export type GetTopicRuleResponse = {
  /** The rule ARN. */
  ruleArn?: string;
  rule?: TopicRule;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getTopicRuleResponseSchema: Schema<GetTopicRuleResponse> = s.object<GetTopicRuleResponse>(
  {
    ruleArn: s.optional(s.string()),
    rule: s.optional(s.lazy(() => topicRuleSchema)),
  },
  { additionalProperties: s.json() },
);
