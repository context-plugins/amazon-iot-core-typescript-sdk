import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { operatorSchema, type Operator } from "./operator.js";

export type MetricDimension = {
  /** A unique identifier for the dimension. */
  dimensionName: string;
  /**
   * Defines how the dimensionValues of a dimension are interpreted. For example, for dimension type
   * TOPIC_FILTER, the IN operator, a message will be counted only if its topic matches one of the
   * topic filters. With NOT_IN operator, a message will be counted only if it doesn't match any of
   * the topic filters. The operator is optional: if it's not provided (is null), it will be
   * interpreted as IN.
   */
  operator?: Operator;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const metricDimensionSchema: Schema<MetricDimension> = s.object<MetricDimension>(
  {
    dimensionName: s.string(),
    operator: s.optional(s.lazy(() => operatorSchema)),
  },
  { additionalProperties: s.json() },
);
