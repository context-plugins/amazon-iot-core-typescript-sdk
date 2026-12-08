import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { resourceIdentifierSchema, type ResourceIdentifier } from "./resource-identifier.js";

export type AuditFindingsRequest = {
  /**
   * A filter to limit results to the audit with the specified ID. You must specify either the
   * taskId or the startTime and endTime, but not both.
   */
  taskId?: string;
  /** A filter to limit results to the findings for the specified audit check. */
  checkName?: string;
  resourceIdentifier?: ResourceIdentifier;
  /** The maximum number of results to return at one time. The default is 25. */
  maxResults?: number;
  /** The token for the next set of results. */
  nextToken?: string;
  /**
   * A filter to limit results to those found after the specified time. You must specify either the
   * startTime and endTime or the taskId, but not both.
   */
  startTime?: Date;
  /**
   * A filter to limit results to those found before the specified time. You must specify either the
   * startTime and endTime or the taskId, but not both.
   */
  endTime?: Date;
  /**
   * Boolean flag indicating whether only the suppressed findings or the unsuppressed findings
   * should be listed. If this parameter isn't provided, the response will list both suppressed and
   * unsuppressed findings.
   */
  listSuppressedFindings?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const auditFindingsRequestSchema: Schema<AuditFindingsRequest> = s.object<AuditFindingsRequest>(
  {
    taskId: s.optional(s.string()),
    checkName: s.optional(s.string()),
    resourceIdentifier: s.optional(s.lazy(() => resourceIdentifierSchema)),
    maxResults: s.optional(s.int()),
    nextToken: s.optional(s.string()),
    startTime: s.optional(s.dateTime()),
    endTime: s.optional(s.dateTime()),
    listSuppressedFindings: s.optional(s.boolean()),
  },
  { additionalProperties: s.json() },
);
