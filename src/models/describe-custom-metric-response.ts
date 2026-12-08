import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { metricTypeSchema, type MetricType } from "./metric-type.js";

export type DescribeCustomMetricResponse = {
  /** The name of the custom metric. */
  metricName?: string;
  /** The Amazon Resource Number (ARN) of the custom metric. */
  metricArn?: string;
  /**
   * The type of the custom metric. The type number only takes a single metric value as an input,
   * but while submitting the metrics value in the DeviceMetrics report, it must be passed as an
   * array with a single value.
   */
  metricType?: MetricType;
  /**
   * Field represents a friendly name in the console for the custom metric; doesn't have to be
   * unique. Don't use this name as the metric identifier in the device metric report. Can be
   * updated.
   */
  displayName?: string;
  /** The creation date of the custom metric in milliseconds since epoch. */
  creationDate?: Date;
  /** The time the custom metric was last modified in milliseconds since epoch. */
  lastModifiedDate?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeCustomMetricResponseSchema: Schema<DescribeCustomMetricResponse> =
  s.object<DescribeCustomMetricResponse>(
    {
      metricName: s.optional(s.string()),
      metricArn: s.optional(s.string()),
      metricType: s.optional(s.lazy(() => metricTypeSchema)),
      displayName: s.optional(s.string()),
      creationDate: s.optional(s.dateTime()),
      lastModifiedDate: s.optional(s.dateTime()),
    },
    { additionalProperties: s.json() },
  );
