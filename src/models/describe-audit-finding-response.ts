import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { auditFindingSchema, type AuditFinding } from "./audit-finding.js";

export type DescribeAuditFindingResponse = {
  finding?: AuditFinding;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeAuditFindingResponseSchema: Schema<DescribeAuditFindingResponse> =
  s.object<DescribeAuditFindingResponse>(
    {
      finding: s.optional(s.lazy(() => auditFindingSchema)),
    },
    { additionalProperties: s.json() },
  );
