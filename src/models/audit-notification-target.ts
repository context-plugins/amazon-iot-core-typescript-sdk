import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AuditNotificationTarget = {
  /** The ARN of the target (SNS topic) to which audit notifications are sent. */
  targetArn?: string;
  /** The ARN of the role that grants permission to send notifications to the target. */
  roleArn?: string;
  /** True if notifications to the target are enabled. */
  enabled?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const auditNotificationTargetSchema: Schema<AuditNotificationTarget> =
  s.object<AuditNotificationTarget>(
    {
      targetArn: s.optional(s.string()),
      roleArn: s.optional(s.string()),
      enabled: s.optional(s.boolean()),
    },
    { additionalProperties: s.json() },
  );
