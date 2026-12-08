import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  auditMitigationActionsTaskMetadataSchema,
  type AuditMitigationActionsTaskMetadata,
} from "./audit-mitigation-actions-task-metadata.js";

export type ListAuditMitigationActionsTasksResponse = {
  /** The collection of audit mitigation tasks that matched the filter criteria. */
  tasks?: AuditMitigationActionsTaskMetadata[];
  /** The token for the next set of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listAuditMitigationActionsTasksResponseSchema: Schema<ListAuditMitigationActionsTasksResponse> =
  s.object<ListAuditMitigationActionsTasksResponse>(
    {
      tasks: s.optional(s.array(s.lazy(() => auditMitigationActionsTaskMetadataSchema))),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
