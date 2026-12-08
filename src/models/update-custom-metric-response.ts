import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { metricTypeSchema, type MetricType } from "./metric-type.js";

export type UpdateCustomMetricResponse = {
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
  /** A friendly name in the console for the custom metric */
  displayName?: string;
  /** The creation date of the custom metric in milliseconds since epoch. */
  creationDate?: Date;
  /** The time the custom metric was last modified in milliseconds since epoch. */
  lastModifiedDate?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateCustomMetricResponseSchema: Schema<UpdateCustomMetricResponse> =
  s.object<UpdateCustomMetricResponse>(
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
