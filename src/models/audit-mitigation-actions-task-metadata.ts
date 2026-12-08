import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { taskStatusSchema, type TaskStatus } from "./task-status.js";

export type AuditMitigationActionsTaskMetadata = {
  /** The unique identifier for the task. */
  taskId?: string;
  /** The time at which the audit mitigation actions task was started. */
  startTime?: Date;
  /** The current state of the audit mitigation actions task. */
  taskStatus?: TaskStatus;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const auditMitigationActionsTaskMetadataSchema: Schema<AuditMitigationActionsTaskMetadata> =
  s.object<AuditMitigationActionsTaskMetadata>(
    {
      taskId: s.optional(s.string()),
      startTime: s.optional(s.dateTime()),
      taskStatus: s.optional(s.lazy(() => taskStatusSchema)),
    },
    { additionalProperties: s.json() },
  );
