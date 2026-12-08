import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The aggregation period of the summary metric. */
export const AggregationPeriodSummaryMetricQuery = {
  OneHour: "OneHour",
  OneDay: "OneDay",
  OneWeek: "OneWeek",
} as const;
export type AggregationPeriodSummaryMetricQuery =
  | (typeof AggregationPeriodSummaryMetricQuery)[keyof typeof AggregationPeriodSummaryMetricQuery]
  | (string & {});

export const aggregationPeriodSummaryMetricQuerySchema: EnumSchema<AggregationPeriodSummaryMetricQuery> =
  s.enumOf<AggregationPeriodSummaryMetricQuery>(AggregationPeriodSummaryMetricQuery);
