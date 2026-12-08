import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  summaryMetricConfigurationSchema,
  type SummaryMetricConfiguration,
} from "./summary-metric-configuration.js";

export type GetMetricConfigurationResponse = {
  summaryMetric?: SummaryMetricConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getMetricConfigurationResponseSchema: Schema<GetMetricConfigurationResponse> =
  s.object<GetMetricConfigurationResponse>(
    {
      summaryMetric: s.optional(s.lazy(() => summaryMetricConfigurationSchema)),
      _keysMap: {
        summaryMetric: "SummaryMetric",
      },
    },
    { additionalProperties: s.json() },
  );
