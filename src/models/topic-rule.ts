import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { actionSchema, type Action } from "./action.js";

export type TopicRule = {
  /** The name of the rule. */
  ruleName?: string;
  /**
   * The SQL statement used to query the topic. When using a SQL query with multiple lines, be sure
   * to escape the newline characters.
   */
  sql?: string;
  /** The description of the rule. */
  description?: string;
  /** The date and time the rule was created. */
  createdAt?: Date;
  /** The actions associated with the rule. */
  actions?: Action[];
  /** Specifies whether the rule is disabled. */
  ruleDisabled?: boolean;
  /** The version of the SQL rules engine to use when evaluating the rule. */
  awsIotSqlVersion?: string;
  errorAction?: Action;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const topicRuleSchema: Schema<TopicRule> = s.object<TopicRule>(
  {
    ruleName: s.optional(s.string()),
    sql: s.optional(s.string()),
    description: s.optional(s.string()),
    createdAt: s.optional(s.dateTime()),
    actions: s.optional(s.array(s.lazy(() => actionSchema))),
    ruleDisabled: s.optional(s.boolean()),
    awsIotSqlVersion: s.optional(s.string()),
    errorAction: s.optional(s.lazy(() => actionSchema)),
  },
  { additionalProperties: s.json() },
);
