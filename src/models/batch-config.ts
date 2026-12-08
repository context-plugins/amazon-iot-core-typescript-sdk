import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type BatchConfig = {
  /**
   * The maximum amount of time (in milliseconds) that an outgoing call waits for other calls with
   * which it batches messages of the same type. The higher the setting, the longer the latency of
   * the batched HTTP Action will be.
   */
  maxBatchOpenMs?: number;
  /** The maximum number of messages that are batched together in a single action execution. */
  maxBatchSize?: number;
  /** Maximum size of a message batch, in bytes. */
  maxBatchSizeBytes?: number;
  /**
   * Whether to allow batching messages from different MQTT topics into a single HTTP request. By
   * default, only messages from the same topic are batched together. The default value is false.
   * When batchAcrossTopics is enabled, the error payload format changes: the topic field moves from
   * the top level to inside each entry in the payloadsWithMetadata array, since each message in the
   * batch may originate from a different topic. Messages are always batched within the scope of the
   * same account, rule name, target HTTP endpoint URL, and billing group. Messages that differ in
   * any of these attributes are neve
   */
  batchAcrossTopics?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchConfigSchema: Schema<BatchConfig> = s.object<BatchConfig>(
  {
    maxBatchOpenMs: s.optional(s.int()),
    maxBatchSize: s.optional(s.int()),
    maxBatchSizeBytes: s.optional(s.int()),
    batchAcrossTopics: s.optional(s.boolean()),
  },
  { additionalProperties: s.json() },
);
