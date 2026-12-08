import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type StatisticalThreshold = {
  /**
   * The percentile that resolves to a threshold value by which compliance with a behavior is
   * determined. Metrics are collected over the specified period (durationSeconds) from all
   * reporting devices in your account and statistical ranks are calculated. Then, the measurements
   * from a device are collected over the same period. If the accumulated measurements from the
   * device fall above or below (comparisonOperator) the value associated with the percentile
   * specified, then the device is considered to be in compliance with the behavior, otherwise a
   * violation occurs.
   */
  statistic?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const statisticalThresholdSchema: Schema<StatisticalThreshold> = s.object<StatisticalThreshold>(
  {
    statistic: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
