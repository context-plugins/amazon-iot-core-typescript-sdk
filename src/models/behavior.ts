import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { behaviorCriteriaSchema, type BehaviorCriteria } from "./behavior-criteria.js";
import { metricDimensionSchema, type MetricDimension } from "./metric-dimension.js";

export type Behavior = {
  /** The name you've given to the behavior. */
  name: string;
  /** What is measured by the behavior. */
  metric?: string;
  metricDimension?: MetricDimension;
  criteria?: BehaviorCriteria;
  /** Suppresses alerts. */
  suppressAlerts?: boolean;
  /** Value indicates exporting metrics related to the behavior when it is true. */
  exportMetric?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const behaviorSchema: Schema<Behavior> = s.object<Behavior>(
  {
    name: s.string(),
    metric: s.optional(s.string()),
    metricDimension: s.optional(s.lazy(() => metricDimensionSchema)),
    criteria: s.optional(s.lazy(() => behaviorCriteriaSchema)),
    suppressAlerts: s.optional(s.boolean()),
    exportMetric: s.optional(s.boolean()),
  },
  { additionalProperties: s.json() },
);
