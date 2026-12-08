import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  topicRuleDestinationConfigurationSchema,
  type TopicRuleDestinationConfiguration,
} from "./topic-rule-destination-configuration.js";

export type DestinationsRequest = {
  destinationConfiguration: TopicRuleDestinationConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const destinationsRequestSchema: Schema<DestinationsRequest> = s.object<DestinationsRequest>(
  {
    destinationConfiguration: topicRuleDestinationConfigurationSchema,
  },
  { additionalProperties: s.json() },
);
