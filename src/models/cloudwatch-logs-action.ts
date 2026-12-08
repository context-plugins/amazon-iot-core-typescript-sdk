import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CloudwatchLogsAction = {
  /** The IAM role that allows access to the CloudWatch log. */
  roleArn: string;
  /** The CloudWatch log group to which the action sends data. */
  logGroupName: string;
  /**
   * Indicates whether batches of log records will be extracted and uploaded into CloudWatch. Values
   * include true or false (default).
   */
  batchMode?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const cloudwatchLogsActionSchema: Schema<CloudwatchLogsAction> = s.object<CloudwatchLogsAction>(
  {
    roleArn: s.string(),
    logGroupName: s.string(),
    batchMode: s.optional(s.boolean()),
  },
  { additionalProperties: s.json() },
);
