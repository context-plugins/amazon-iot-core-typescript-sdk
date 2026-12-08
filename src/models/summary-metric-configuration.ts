import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusSummaryMetricConfigurationSchema,
  type StatusSummaryMetricConfiguration,
} from "./status-summary-metric-configuration.js";

export type SummaryMetricConfiguration = {
  /** The status of the configuration of summary metrics. */
  status?: StatusSummaryMetricConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const summaryMetricConfigurationSchema: Schema<SummaryMetricConfiguration> =
  s.object<SummaryMetricConfiguration>(
    {
      status: s.optional(s.lazy(() => statusSummaryMetricConfigurationSchema)),
      _keysMap: {
        status: "Status",
      },
    },
    { additionalProperties: s.json() },
  );
