import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { metricValueSchema, type MetricValue } from "./metric-value.js";

export type MetricDatum = {
  /** The time the metric value was reported. */
  timestamp?: Date;
  value?: MetricValue;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const metricDatumSchema: Schema<MetricDatum> = s.object<MetricDatum>(
  {
    timestamp: s.optional(s.dateTime()),
    value: s.optional(s.lazy(() => metricValueSchema)),
  },
  { additionalProperties: s.json() },
);
