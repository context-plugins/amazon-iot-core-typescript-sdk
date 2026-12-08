import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { checkRunStatusSchema, type CheckRunStatus } from "./check-run-status.js";

export type AuditCheckDetails = {
  /**
   * The completion status of this check. One of "IN_PROGRESS", "WAITING_FOR_DATA_COLLECTION",
   * "CANCELED", "COMPLETED_COMPLIANT", "COMPLETED_NON_COMPLIANT", or "FAILED".
   */
  checkRunStatus?: CheckRunStatus;
  /** True if the check is complete and found all resources compliant. */
  checkCompliant?: boolean;
  /** The number of resources on which the check was performed. */
  totalResourcesCount?: number;
  /** The number of resources that were found noncompliant during the check. */
  nonCompliantResourcesCount?: number;
  /**
   * Describes how many of the non-compliant resources created during the evaluation of an audit
   * check were marked as suppressed.
   */
  suppressedNonCompliantResourcesCount?: number;
  /**
   * The code of any error encountered when this check is performed during this audit. One of
   * "INSUFFICIENT_PERMISSIONS" or "AUDIT_CHECK_DISABLED".
   */
  errorCode?: string;
  /**
   * The message associated with any error encountered when this check is performed during this
   * audit.
   */
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const auditCheckDetailsSchema: Schema<AuditCheckDetails> = s.object<AuditCheckDetails>(
  {
    checkRunStatus: s.optional(s.lazy(() => checkRunStatusSchema)),
    checkCompliant: s.optional(s.boolean()),
    totalResourcesCount: s.optional(s.int()),
    nonCompliantResourcesCount: s.optional(s.int()),
    suppressedNonCompliantResourcesCount: s.optional(s.int()),
    errorCode: s.optional(s.string()),
    message: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
