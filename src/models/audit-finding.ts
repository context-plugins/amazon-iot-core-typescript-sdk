import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { nonCompliantResourceSchema, type NonCompliantResource } from "./non-compliant-resource.js";
import { relatedResourceSchema, type RelatedResource } from "./related-resource.js";
import { severitySchema, type Severity } from "./severity.js";

export type AuditFinding = {
  /**
   * A unique identifier for this set of audit findings. This identifier is used to apply mitigation
   * tasks to one or more sets of findings.
   */
  findingId?: string;
  /** The ID of the audit that generated this result (finding). */
  taskId?: string;
  /** The audit check that generated this result. */
  checkName?: string;
  /** The time the audit started. */
  taskStartTime?: Date;
  /** The time the result (finding) was discovered. */
  findingTime?: Date;
  /** The severity of the result (finding). */
  severity?: Severity;
  nonCompliantResource?: NonCompliantResource;
  /** The list of related resources. */
  relatedResources?: RelatedResource[];
  /** The reason the resource was noncompliant. */
  reasonForNonCompliance?: string;
  /** A code that indicates the reason that the resource was noncompliant. */
  reasonForNonComplianceCode?: string;
  /** Indicates whether the audit finding was suppressed or not during reporting. */
  isSuppressed?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const auditFindingSchema: Schema<AuditFinding> = s.object<AuditFinding>(
  {
    findingId: s.optional(s.string()),
    taskId: s.optional(s.string()),
    checkName: s.optional(s.string()),
    taskStartTime: s.optional(s.dateTime()),
    findingTime: s.optional(s.dateTime()),
    severity: s.optional(s.lazy(() => severitySchema)),
    nonCompliantResource: s.optional(s.lazy(() => nonCompliantResourceSchema)),
    relatedResources: s.optional(s.array(s.lazy(() => relatedResourceSchema))),
    reasonForNonCompliance: s.optional(s.string()),
    reasonForNonComplianceCode: s.optional(s.string()),
    isSuppressed: s.optional(s.boolean()),
  },
  { additionalProperties: s.json() },
);
