import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { auditSuppressionSchema, type AuditSuppression } from "./audit-suppression.js";

export type ListAuditSuppressionsResponse = {
  /** List of audit suppressions. */
  suppressions?: AuditSuppression[];
  /**
   * A token that can be used to retrieve the next set of results, or null if there are no
   * additional results.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listAuditSuppressionsResponseSchema: Schema<ListAuditSuppressionsResponse> =
  s.object<ListAuditSuppressionsResponse>(
    {
      suppressions: s.optional(s.array(s.lazy(() => auditSuppressionSchema))),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
