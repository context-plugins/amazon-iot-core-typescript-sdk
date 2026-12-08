import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the configuration of summary metrics. */
export const StatusSummaryMetricConfiguration = {
  Enabled: "Enabled",
  Disabled: "Disabled",
} as const;
export type StatusSummaryMetricConfiguration =
  | (typeof StatusSummaryMetricConfiguration)[keyof typeof StatusSummaryMetricConfiguration]
  | (string & {});

export const statusSummaryMetricConfigurationSchema: EnumSchema<StatusSummaryMetricConfiguration> =
  s.enumOf<StatusSummaryMetricConfiguration>(StatusSummaryMetricConfiguration);
