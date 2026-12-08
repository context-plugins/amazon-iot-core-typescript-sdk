import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current status of the task. */
export const TaskStatusDescribeAuditMitigationActionsTaskResponse = {
  InProgress: "IN_PROGRESS",
  Completed: "COMPLETED",
  Failed: "FAILED",
  Canceled: "CANCELED",
} as const;
export type TaskStatusDescribeAuditMitigationActionsTaskResponse =
  | (typeof TaskStatusDescribeAuditMitigationActionsTaskResponse)[keyof typeof TaskStatusDescribeAuditMitigationActionsTaskResponse]
  | (string & {});

export const taskStatusDescribeAuditMitigationActionsTaskResponseSchema: EnumSchema<TaskStatusDescribeAuditMitigationActionsTaskResponse> =
  s.enumOf<TaskStatusDescribeAuditMitigationActionsTaskResponse>(
    TaskStatusDescribeAuditMitigationActionsTaskResponse,
  );
