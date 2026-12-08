import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type InfluxDbBatchConfig = {
  /**
   * The maximum number of data points to collect in a batch. If you don't specify a value, this
   * limit doesn't apply. IoT then closes each batch when another configured limit is reached.
   */
  maxBatchSize?: number;
  /**
   * The maximum length of time, in milliseconds, to keep a batch open before writing it to
   * InfluxDB. If you don't specify a value, this limit doesn't apply. IoT then closes each batch
   * when another configured limit is reached.
   */
  maxBatchOpenMs?: number;
  /**
   * The maximum size of a batch, in bytes, before IoT writes it to InfluxDB. If you don't specify a
   * value, this limit doesn't apply. IoT then closes each batch when another configured limit is
   * reached.
   */
  maxBatchSizeBytes?: number;
  /**
   * Specifies whether to collect data points from different topics into the same batch. If omitted
   * or false, IoT batches data points for each topic separately.
   */
  batchAcrossTopics?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const influxDbBatchConfigSchema: Schema<InfluxDbBatchConfig> = s.object<InfluxDbBatchConfig>(
  {
    maxBatchSize: s.optional(s.int()),
    maxBatchOpenMs: s.optional(s.int()),
    maxBatchSizeBytes: s.optional(s.int()),
    batchAcrossTopics: s.optional(s.boolean()),
  },
  { additionalProperties: s.json() },
);
