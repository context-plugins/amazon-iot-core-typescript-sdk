import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  taskStatusAuditTaskMetadataSchema,
  type TaskStatusAuditTaskMetadata,
} from "./task-status-audit-task-metadata.js";
import { taskTypeSchema, type TaskType } from "./task-type.js";

export type AuditTaskMetadata = {
  /** The ID of this audit. */
  taskId?: string;
  /** The status of this audit. One of "IN_PROGRESS", "COMPLETED", "FAILED", or "CANCELED". */
  taskStatus?: TaskStatusAuditTaskMetadata;
  /** The type of this audit. One of "ON_DEMAND_AUDIT_TASK" or "SCHEDULED_AUDIT_TASK". */
  taskType?: TaskType;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const auditTaskMetadataSchema: Schema<AuditTaskMetadata> = s.object<AuditTaskMetadata>(
  {
    taskId: s.optional(s.string()),
    taskStatus: s.optional(s.lazy(() => taskStatusAuditTaskMetadataSchema)),
    taskType: s.optional(s.lazy(() => taskTypeSchema)),
  },
  { additionalProperties: s.json() },
);
