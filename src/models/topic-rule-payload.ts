import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { actionSchema, type Action } from "./action.js";

export type TopicRulePayload = {
  /**
   * The SQL statement used to query the topic. For more information, see IoT SQL Reference in the
   * IoT Developer Guide.
   */
  sql: string;
  /** The description of the rule. */
  description?: string;
  /** The actions associated with the rule. */
  actions: Action[];
  /** Specifies whether the rule is disabled. */
  ruleDisabled?: boolean;
  /** The version of the SQL rules engine to use when evaluating the rule. */
  awsIotSqlVersion?: string;
  errorAction?: Action;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const topicRulePayloadSchema: Schema<TopicRulePayload> = s.object<TopicRulePayload>(
  {
    sql: s.string(),
    description: s.optional(s.string()),
    actions: s.array(s.lazy(() => actionSchema)),
    ruleDisabled: s.optional(s.boolean()),
    awsIotSqlVersion: s.optional(s.string()),
    errorAction: s.optional(s.lazy(() => actionSchema)),
  },
  { additionalProperties: s.json() },
);
