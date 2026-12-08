import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The type of the custom metric. The type number only takes a single metric value as an input, but
 * while submitting the metrics value in the DeviceMetrics report, it must be passed as an array
 * with a single value.
 */
export const MetricType = {
  StringList: "string-list",
  IpAddressList: "ip-address-list",
  NumberList: "number-list",
  Number: "number",
} as const;
export type MetricType = (typeof MetricType)[keyof typeof MetricType] | (string & {});

export const metricTypeSchema: EnumSchema<MetricType> = s.enumOf<MetricType>(MetricType);
