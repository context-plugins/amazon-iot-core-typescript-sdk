import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type MetricQueryValue = {
  /** The minimum of the values of all data points collected during the aggregation period. */
  min?: number;
  /** The maximum of the values of all the data points collected during the aggregation period. */
  max?: number;
  /** The sum of the values of all data points collected during the aggregation period. */
  sum?: number;
  /** The average of the values of all data points collected during the aggregation period. */
  avg?: number;
  /**
   * The standard deviation of the values of all data points collected during the aggregation
   * period.
   */
  std?: number;
  /**
   * The 90th percentile of the values of all data points collected during the aggregation period.
   */
  p90?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const metricQueryValueSchema: Schema<MetricQueryValue> = s.object<MetricQueryValue>(
  {
    min: s.optional(s.float64()),
    max: s.optional(s.float64()),
    sum: s.optional(s.float64()),
    avg: s.optional(s.float64()),
    std: s.optional(s.float64()),
    p90: s.optional(s.float64()),
    _keysMap: {
      min: "Min",
      max: "Max",
      sum: "Sum",
      avg: "Avg",
      std: "Std",
      p90: "P90",
    },
  },
  { additionalProperties: s.json() },
);
