import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AuditMitigationActionsTaskTarget = {
  /**
   * If the task will apply a mitigation action to findings from a specific audit, this value
   * uniquely identifies the audit.
   */
  auditTaskId?: string;
  /**
   * If the task will apply a mitigation action to one or more listed findings, this value uniquely
   * identifies those findings.
   */
  findingIds?: string[];
  /**
   * Specifies a filter in the form of an audit check and set of reason codes that identify the
   * findings from the audit to which the audit mitigation actions task apply.
   */
  auditCheckToReasonCodeFilter?: Record<string, unknown>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const auditMitigationActionsTaskTargetSchema: Schema<AuditMitigationActionsTaskTarget> =
  s.object<AuditMitigationActionsTaskTarget>(
    {
      auditTaskId: s.optional(s.string()),
      findingIds: s.optional(s.array(s.string())),
      auditCheckToReasonCodeFilter: s.optional(s.record(s.string(), s.unknown())),
    },
    { additionalProperties: s.json() },
  );
