import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { auditFindingSchema, type AuditFinding } from "./audit-finding.js";

export type ListAuditFindingsResponse = {
  /** The findings (results) of the audit. */
  findings?: AuditFinding[];
  /**
   * A token that can be used to retrieve the next set of results, or null if there are no
   * additional results.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listAuditFindingsResponseSchema: Schema<ListAuditFindingsResponse> =
  s.object<ListAuditFindingsResponse>(
    {
      findings: s.optional(s.array(s.lazy(() => auditFindingSchema))),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
