import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type MetricValue = {
  /**
   * If the comparisonOperator calls for a numeric value, use this to specify that numeric value to
   * be compared with the metric.
   */
  count?: number;
  /**
   * If the comparisonOperator calls for a set of CIDRs, use this to specify that set to be compared
   * with the metric.
   */
  cidrs?: string[];
  /**
   * If the comparisonOperator calls for a set of ports, use this to specify that set to be compared
   * with the metric.
   */
  ports?: number[];
  /** The numeral value of a metric. */
  number?: number;
  /** The numeral values of a metric. */
  numbers?: number[];
  /** The string values of a metric. */
  strings?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const metricValueSchema: Schema<MetricValue> = s.object<MetricValue>(
  {
    count: s.optional(s.int()),
    cidrs: s.optional(s.array(s.string())),
    ports: s.optional(s.array(s.int())),
    number: s.optional(s.float64()),
    numbers: s.optional(s.array(s.float64())),
    strings: s.optional(s.array(s.string())),
  },
  { additionalProperties: s.json() },
);
