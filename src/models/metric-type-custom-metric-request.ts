import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The type of the custom metric. The type number only takes a single metric value as an input, but
 * when you submit the metrics value in the DeviceMetrics report, you must pass it as an array with
 * a single value.
 */
export const MetricTypeCustomMetricRequest = {
  StringList: "string-list",
  IpAddressList: "ip-address-list",
  NumberList: "number-list",
  Number: "number",
} as const;
export type MetricTypeCustomMetricRequest =
  | (typeof MetricTypeCustomMetricRequest)[keyof typeof MetricTypeCustomMetricRequest]
  | (string & {});

export const metricTypeCustomMetricRequestSchema: EnumSchema<MetricTypeCustomMetricRequest> =
  s.enumOf<MetricTypeCustomMetricRequest>(MetricTypeCustomMetricRequest);
