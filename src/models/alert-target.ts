import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AlertTarget = {
  /** The Amazon Resource Name (ARN) of the notification target to which alerts are sent. */
  alertTargetArn: string;
  /** The ARN of the role that grants permission to send alerts to the notification target. */
  roleArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const alertTargetSchema: Schema<AlertTarget> = s.object<AlertTarget>(
  {
    alertTargetArn: s.string(),
    roleArn: s.string(),
  },
  { additionalProperties: s.json() },
);
