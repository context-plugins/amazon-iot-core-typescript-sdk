import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Statistics = {
  /**
   * The count of things that match the query string criteria and contain a valid aggregation field
   * value.
   */
  count?: number;
  /** The average of the aggregated field values. */
  average?: number;
  /** The sum of the aggregated field values. */
  sum?: number;
  /** The minimum aggregated field value. */
  minimum?: number;
  /** The maximum aggregated field value. */
  maximum?: number;
  /** The sum of the squares of the aggregated field values. */
  sumOfSquares?: number;
  /** The variance of the aggregated field values. */
  variance?: number;
  /** The standard deviation of the aggregated field values. */
  stdDeviation?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const statisticsSchema: Schema<Statistics> = s.object<Statistics>(
  {
    count: s.optional(s.int()),
    average: s.optional(s.float64()),
    sum: s.optional(s.float64()),
    minimum: s.optional(s.float64()),
    maximum: s.optional(s.float64()),
    sumOfSquares: s.optional(s.float64()),
    variance: s.optional(s.float64()),
    stdDeviation: s.optional(s.float64()),
  },
  { additionalProperties: s.json() },
);
