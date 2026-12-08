import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { metricDatumSchema, type MetricDatum } from "./metric-datum.js";

export type ListMetricValuesResponse = {
  /** The data the thing reports for the metric during the specified time period. */
  metricDatumList?: MetricDatum[];
  /**
   * A token that can be used to retrieve the next set of results, or null if there are no
   * additional results.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listMetricValuesResponseSchema: Schema<ListMetricValuesResponse> =
  s.object<ListMetricValuesResponse>(
    {
      metricDatumList: s.optional(s.array(s.lazy(() => metricDatumSchema))),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
