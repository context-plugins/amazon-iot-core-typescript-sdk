import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { auditTaskMetadataSchema, type AuditTaskMetadata } from "./audit-task-metadata.js";

export type ListAuditTasksResponse = {
  /** The audits that were performed during the specified time period. */
  tasks?: AuditTaskMetadata[];
  /**
   * A token that can be used to retrieve the next set of results, or null if there are no
   * additional results.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listAuditTasksResponseSchema: Schema<ListAuditTasksResponse> = s.object<ListAuditTasksResponse>(
  {
    tasks: s.optional(s.array(s.lazy(() => auditTaskMetadataSchema))),
    nextToken: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
