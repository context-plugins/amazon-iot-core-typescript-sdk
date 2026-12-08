import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { subscriptionSummarySchema, type SubscriptionSummary } from "./subscription-summary.js";

export type ListSubscriptionsResponse = {
  /**
   * A list of topic filters and their associated Quality of Service (QoS) levels that the client is
   * subscribed to.
   */
  subscriptions?: SubscriptionSummary[];
  /**
   * The token to use to get the next set of results, or null if there are no additional results.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listSubscriptionsResponseSchema: Schema<ListSubscriptionsResponse> =
  s.object<ListSubscriptionsResponse>(
    {
      subscriptions: s.optional(s.array(s.lazy(() => subscriptionSummarySchema))),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
