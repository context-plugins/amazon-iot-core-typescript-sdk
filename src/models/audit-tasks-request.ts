import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AuditTasksRequest = {
  /**
   * Which checks are performed during the audit. The checks you specify must be enabled for your
   * account or an exception occurs. Use DescribeAccountAuditConfiguration to see the list of all
   * checks, including those that are enabled or UpdateAccountAuditConfiguration to select which
   * checks are enabled.
   */
  targetCheckNames: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const auditTasksRequestSchema: Schema<AuditTasksRequest> = s.object<AuditTasksRequest>(
  {
    targetCheckNames: s.array(s.string()),
  },
  { additionalProperties: s.json() },
);
