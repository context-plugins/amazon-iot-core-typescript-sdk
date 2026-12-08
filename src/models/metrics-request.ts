import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { summaryMetricQuerySchema, type SummaryMetricQuery } from "./summary-metric-query.js";

export type MetricsRequest = {
  /** The list of queries to retrieve the summary metrics. */
  summaryMetricQueries?: SummaryMetricQuery[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const metricsRequestSchema: Schema<MetricsRequest> = s.object<MetricsRequest>(
  {
    summaryMetricQueries: s.optional(s.array(s.lazy(() => summaryMetricQuerySchema))),
    _keysMap: {
      summaryMetricQueries: "SummaryMetricQueries",
    },
  },
  { additionalProperties: s.json() },
);
