import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { auditCheckConfigurationSchema, type AuditCheckConfiguration } from "./audit-check-configuration.js";
import { auditNotificationTargetSchema, type AuditNotificationTarget } from "./audit-notification-target.js";

export type DescribeAccountAuditConfigurationResponse = {
  /**
   * The ARN of the role that grants permission to IoT to access information about your devices,
   * policies, certificates, and other items as required when performing an audit. On the first call
   * to UpdateAccountAuditConfiguration, this parameter is required.
   */
  roleArn?: string;
  /** Information about the targets to which audit notifications are sent for this account. */
  auditNotificationTargetConfigurations?: Record<string, AuditNotificationTarget>;
  /** Which audit checks are enabled and disabled for this account. */
  auditCheckConfigurations?: Record<string, AuditCheckConfiguration>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeAccountAuditConfigurationResponseSchema: Schema<DescribeAccountAuditConfigurationResponse> =
  s.object<DescribeAccountAuditConfigurationResponse>(
    {
      roleArn: s.optional(s.string()),
      auditNotificationTargetConfigurations: s.optional(
        s.record(
          s.string(),
          s.lazy(() => auditNotificationTargetSchema),
        ),
      ),
      auditCheckConfigurations: s.optional(
        s.record(
          s.string(),
          s.lazy(() => auditCheckConfigurationSchema),
        ),
      ),
    },
    { additionalProperties: s.json() },
  );
