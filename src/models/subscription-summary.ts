import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SubscriptionSummary = {
  /**
   * The topic filter pattern that the client is subscribed to. May include MQTT wildcards such as +
   * (single-level) and # (multi-level).
   */
  topicFilter: string;
  /**
   * The Quality of Service (QoS) level for the subscription. Valid values are 0 (at most once) and
   * 1 (at least once).
   */
  qos: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const subscriptionSummarySchema: Schema<SubscriptionSummary> = s.object<SubscriptionSummary>(
  {
    topicFilter: s.string(),
    qos: s.int(),
  },
  { additionalProperties: s.json() },
);
