import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  aggregationPeriodSummaryMetricQuerySchema,
  type AggregationPeriodSummaryMetricQuery,
} from "./aggregation-period-summary-metric-query.js";
import { dimensionSchema, type Dimension } from "./dimension.js";
import {
  metricNameSummaryMetricQuerySchema,
  type MetricNameSummaryMetricQuery,
} from "./metric-name-summary-metric-query.js";

export type SummaryMetricQuery = {
  /** The id of the summary metric query. */
  queryId?: string;
  /** The name of the metric. */
  metricName?: MetricNameSummaryMetricQuery;
  /** The dimensions of the summary metric. */
  dimensions?: Dimension[];
  /** The aggregation period of the summary metric. */
  aggregationPeriod?: AggregationPeriodSummaryMetricQuery;
  /** The start timestamp for the summary metric query. */
  startTimestamp?: Date;
  /** The end timestamp for the summary metric query. */
  endTimestamp?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const summaryMetricQuerySchema: Schema<SummaryMetricQuery> = s.object<SummaryMetricQuery>(
  {
    queryId: s.optional(s.string()),
    metricName: s.optional(s.lazy(() => metricNameSummaryMetricQuerySchema)),
    dimensions: s.optional(s.array(s.lazy(() => dimensionSchema))),
    aggregationPeriod: s.optional(s.lazy(() => aggregationPeriodSummaryMetricQuerySchema)),
    startTimestamp: s.optional(s.dateTime()),
    endTimestamp: s.optional(s.dateTime()),
    _keysMap: {
      queryId: "QueryId",
      metricName: "MetricName",
      dimensions: "Dimensions",
      aggregationPeriod: "AggregationPeriod",
      startTimestamp: "StartTimestamp",
      endTimestamp: "EndTimestamp",
    },
  },
  { additionalProperties: s.json() },
);
