import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The aggregation period of the metric. */
export const AggregationPeriod = {
  OneHour: "OneHour",
  OneDay: "OneDay",
  OneWeek: "OneWeek",
} as const;
export type AggregationPeriod = (typeof AggregationPeriod)[keyof typeof AggregationPeriod] | (string & {});

export const aggregationPeriodSchema: EnumSchema<AggregationPeriod> =
  s.enumOf<AggregationPeriod>(AggregationPeriod);
