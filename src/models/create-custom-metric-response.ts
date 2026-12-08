import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateCustomMetricResponse = {
  /** The name of the custom metric to be used in the metric report. */
  metricName?: string;
  /**
   * The Amazon Resource Number (ARN) of the custom metric. For example,
   * arn:aws-partition:iot:region:accountId:custommetric/metricName
   */
  metricArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createCustomMetricResponseSchema: Schema<CreateCustomMetricResponse> =
  s.object<CreateCustomMetricResponse>(
    {
      metricName: s.optional(s.string()),
      metricArn: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
