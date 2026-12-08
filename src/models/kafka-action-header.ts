import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type KafkaActionHeader = {
  /** The key of the Kafka header. */
  key: string;
  /** The value of the Kafka header. */
  value: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const kafkaActionHeaderSchema: Schema<KafkaActionHeader> = s.object<KafkaActionHeader>(
  {
    key: s.string(),
    value: s.string(),
  },
  { additionalProperties: s.json() },
);
