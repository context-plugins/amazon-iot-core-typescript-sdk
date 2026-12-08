import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { metricDimensionSchema, type MetricDimension } from "./metric-dimension.js";

export type MetricToRetain = {
  /** What is measured by the behavior. */
  metric: string;
  metricDimension?: MetricDimension;
  /** The value indicates exporting metrics related to the MetricToRetain when it's true. */
  exportMetric?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const metricToRetainSchema: Schema<MetricToRetain> = s.object<MetricToRetain>(
  {
    metric: s.string(),
    metricDimension: s.optional(s.lazy(() => metricDimensionSchema)),
    exportMetric: s.optional(s.boolean()),
  },
  { additionalProperties: s.json() },
);
