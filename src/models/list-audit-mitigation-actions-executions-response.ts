import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  auditMitigationActionExecutionMetadataSchema,
  type AuditMitigationActionExecutionMetadata,
} from "./audit-mitigation-action-execution-metadata.js";

export type ListAuditMitigationActionsExecutionsResponse = {
  /**
   * A set of task execution results based on the input parameters. Details include the mitigation
   * action applied, start time, and task status.
   */
  actionsExecutions?: AuditMitigationActionExecutionMetadata[];
  /** The token for the next set of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listAuditMitigationActionsExecutionsResponseSchema: Schema<ListAuditMitigationActionsExecutionsResponse> =
  s.object<ListAuditMitigationActionsExecutionsResponse>(
    {
      actionsExecutions: s.optional(s.array(s.lazy(() => auditMitigationActionExecutionMetadataSchema))),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
