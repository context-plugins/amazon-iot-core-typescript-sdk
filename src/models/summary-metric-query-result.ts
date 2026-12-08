import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { aggregationPeriodSchema, type AggregationPeriod } from "./aggregation-period.js";
import { dimensionSchema, type Dimension } from "./dimension.js";
import { metricNameSchema, type MetricName } from "./metric-name.js";
import { metricQueryValueSchema, type MetricQueryValue } from "./metric-query-value.js";
import { queryStatusSchema, type QueryStatus } from "./query-status.js";

export type SummaryMetricQueryResult = {
  /** The ID of the summary metric results query operation. */
  queryId?: string;
  /** The status of the summary metric query result. */
  queryStatus?: QueryStatus;
  /** The error message for the summary metric query result. */
  error?: string;
  /** The name of the summary metric query result. */
  metricName?: MetricName;
  /** The dimensions of the metric. */
  dimensions?: Dimension[];
  /** The aggregation period of the metric. */
  aggregationPeriod?: AggregationPeriod;
  /** The start timestamp for the summary metric query. */
  startTimestamp?: Date;
  /** The end timestamp for the summary metric query. */
  endTimestamp?: Date;
  /** The timestamp of each aggregation result. */
  timestamps?: Date[];
  /** The list of aggregated summary metric query results. */
  values?: MetricQueryValue[];
  /** The units of measurement to be used for interpreting the aggregation result. */
  unit?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const summaryMetricQueryResultSchema: Schema<SummaryMetricQueryResult> =
  s.object<SummaryMetricQueryResult>(
    {
      queryId: s.optional(s.string()),
      queryStatus: s.optional(s.lazy(() => queryStatusSchema)),
      error: s.optional(s.string()),
      metricName: s.optional(s.lazy(() => metricNameSchema)),
      dimensions: s.optional(s.array(s.lazy(() => dimensionSchema))),
      aggregationPeriod: s.optional(s.lazy(() => aggregationPeriodSchema)),
      startTimestamp: s.optional(s.dateTime()),
      endTimestamp: s.optional(s.dateTime()),
      timestamps: s.optional(s.array(s.dateTime())),
      values: s.optional(s.array(s.lazy(() => metricQueryValueSchema))),
      unit: s.optional(s.string()),
      _keysMap: {
        queryId: "QueryId",
        queryStatus: "QueryStatus",
        error: "Error",
        metricName: "MetricName",
        dimensions: "Dimensions",
        aggregationPeriod: "AggregationPeriod",
        startTimestamp: "StartTimestamp",
        endTimestamp: "EndTimestamp",
        timestamps: "Timestamps",
        values: "Values",
        unit: "Unit",
      },
    },
    { additionalProperties: s.json() },
  );
