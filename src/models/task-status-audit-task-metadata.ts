import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of this audit. One of "IN_PROGRESS", "COMPLETED", "FAILED", or "CANCELED". */
export const TaskStatusAuditTaskMetadata = {
  InProgress: "IN_PROGRESS",
  Completed: "COMPLETED",
  Failed: "FAILED",
  Canceled: "CANCELED",
} as const;
export type TaskStatusAuditTaskMetadata =
  | (typeof TaskStatusAuditTaskMetadata)[keyof typeof TaskStatusAuditTaskMetadata]
  | (string & {});

export const taskStatusAuditTaskMetadataSchema: EnumSchema<TaskStatusAuditTaskMetadata> =
  s.enumOf<TaskStatusAuditTaskMetadata>(TaskStatusAuditTaskMetadata);
