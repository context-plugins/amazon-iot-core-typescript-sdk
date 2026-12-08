import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { kafkaActionHeaderSchema, type KafkaActionHeader } from "./kafka-action-header.js";

export type KafkaAction = {
  /** The ARN of Kafka action's VPC TopicRuleDestination. */
  destinationArn: string;
  /** The Kafka topic for messages to be sent to the Kafka broker. */
  topic: string;
  /** The Kafka message key. */
  key?: string;
  /** The Kafka message partition. */
  partition?: string;
  /** Properties of the Apache Kafka producer client. */
  clientProperties: Record<string, string>;
  /** The list of Kafka headers that you specify. */
  headers?: KafkaActionHeader[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const kafkaActionSchema: Schema<KafkaAction> = s.object<KafkaAction>(
  {
    destinationArn: s.string(),
    topic: s.string(),
    key: s.optional(s.string()),
    partition: s.optional(s.string()),
    clientProperties: s.record(s.string(), s.string()),
    headers: s.optional(s.array(s.lazy(() => kafkaActionHeaderSchema))),
  },
  { additionalProperties: s.json() },
);
