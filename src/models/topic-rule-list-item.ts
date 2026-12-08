import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type TopicRuleListItem = {
  /** The rule ARN. */
  ruleArn?: string;
  /** The name of the rule. */
  ruleName?: string;
  /** The pattern for the topic names that apply. */
  topicPattern?: string;
  /** The date and time the rule was created. */
  createdAt?: Date;
  /** Specifies whether the rule is disabled. */
  ruleDisabled?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const topicRuleListItemSchema: Schema<TopicRuleListItem> = s.object<TopicRuleListItem>(
  {
    ruleArn: s.optional(s.string()),
    ruleName: s.optional(s.string()),
    topicPattern: s.optional(s.string()),
    createdAt: s.optional(s.dateTime()),
    ruleDisabled: s.optional(s.boolean()),
  },
  { additionalProperties: s.json() },
);
