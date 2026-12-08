import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the audit: one of "IN_PROGRESS", "COMPLETED", "FAILED", or "CANCELED". */
export const TaskStatusDescribeAuditTaskResponse = {
  InProgress: "IN_PROGRESS",
  Completed: "COMPLETED",
  Failed: "FAILED",
  Canceled: "CANCELED",
} as const;
export type TaskStatusDescribeAuditTaskResponse =
  | (typeof TaskStatusDescribeAuditTaskResponse)[keyof typeof TaskStatusDescribeAuditTaskResponse]
  | (string & {});

export const taskStatusDescribeAuditTaskResponseSchema: EnumSchema<TaskStatusDescribeAuditTaskResponse> =
  s.enumOf<TaskStatusDescribeAuditTaskResponse>(TaskStatusDescribeAuditTaskResponse);
