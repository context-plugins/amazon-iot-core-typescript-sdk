import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { auditCheckConfigurationSchema, type AuditCheckConfiguration } from "./audit-check-configuration.js";
import { auditNotificationTargetSchema, type AuditNotificationTarget } from "./audit-notification-target.js";

export type AuditConfigurationRequest = {
  /**
   * The Amazon Resource Name (ARN) of the role that grants permission to IoT to access information
   * about your devices, policies, certificates, and other items as required when performing an
   * audit.
   */
  roleArn?: string;
  /** Information about the targets to which audit notifications are sent. */
  auditNotificationTargetConfigurations?: Record<string, AuditNotificationTarget>;
  /**
   * Specifies which audit checks are enabled and disabled for this account. Use
   * DescribeAccountAuditConfiguration to see the list of all checks, including those that are
   * currently enabled. Some data collection might start immediately when certain checks are
   * enabled. When a check is disabled, any data collected so far in relation to the check is
   * deleted. You cannot disable a check if it's used by any scheduled audit. You must first delete
   * the check from the scheduled audit or delete the scheduled audit itself. On the first call to
   * UpdateAccountAuditConfiguration, this parameter is required and must
   */
  auditCheckConfigurations?: Record<string, AuditCheckConfiguration>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const auditConfigurationRequestSchema: Schema<AuditConfigurationRequest> =
  s.object<AuditConfigurationRequest>(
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
