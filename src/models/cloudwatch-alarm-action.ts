import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CloudwatchAlarmAction = {
  /** The IAM role that allows access to the CloudWatch alarm. */
  roleArn: string;
  /** The CloudWatch alarm name. */
  alarmName: string;
  /** The reason for the alarm change. */
  stateReason: string;
  /** The value of the alarm state. Acceptable values are: OK, ALARM, INSUFFICIENT_DATA. */
  stateValue: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const cloudwatchAlarmActionSchema: Schema<CloudwatchAlarmAction> = s.object<CloudwatchAlarmAction>(
  {
    roleArn: s.string(),
    alarmName: s.string(),
    stateReason: s.string(),
    stateValue: s.string(),
  },
  { additionalProperties: s.json() },
);
