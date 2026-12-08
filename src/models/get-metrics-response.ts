import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  summaryMetricQueryResultSchema,
  type SummaryMetricQueryResult,
} from "./summary-metric-query-result.js";

export type GetMetricsResponse = {
  /** The list of summary metrics that were retrieved. */
  summaryMetricQueryResults?: SummaryMetricQueryResult[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getMetricsResponseSchema: Schema<GetMetricsResponse> = s.object<GetMetricsResponse>(
  {
    summaryMetricQueryResults: s.optional(s.array(s.lazy(() => summaryMetricQueryResultSchema))),
    _keysMap: {
      summaryMetricQueryResults: "SummaryMetricQueryResults",
    },
  },
  { additionalProperties: s.json() },
);
