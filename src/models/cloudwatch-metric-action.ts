import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CloudwatchMetricAction = {
  /** The IAM role that allows access to the CloudWatch metric. */
  roleArn: string;
  /** The CloudWatch metric namespace name. */
  metricNamespace: string;
  /** The CloudWatch metric name. */
  metricName: string;
  /** The CloudWatch metric value. */
  metricValue: string;
  /** The metric unit supported by CloudWatch. */
  metricUnit: string;
  /** An optional Unix timestamp. */
  metricTimestamp?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const cloudwatchMetricActionSchema: Schema<CloudwatchMetricAction> = s.object<CloudwatchMetricAction>(
  {
    roleArn: s.string(),
    metricNamespace: s.string(),
    metricName: s.string(),
    metricValue: s.string(),
    metricUnit: s.string(),
    metricTimestamp: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
