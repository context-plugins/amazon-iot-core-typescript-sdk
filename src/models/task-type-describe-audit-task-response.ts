import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of audit: "ON_DEMAND_AUDIT_TASK" or "SCHEDULED_AUDIT_TASK". */
export const TaskTypeDescribeAuditTaskResponse = {
  OnDemandAuditTask: "ON_DEMAND_AUDIT_TASK",
  ScheduledAuditTask: "SCHEDULED_AUDIT_TASK",
} as const;
export type TaskTypeDescribeAuditTaskResponse =
  | (typeof TaskTypeDescribeAuditTaskResponse)[keyof typeof TaskTypeDescribeAuditTaskResponse]
  | (string & {});

export const taskTypeDescribeAuditTaskResponseSchema: EnumSchema<TaskTypeDescribeAuditTaskResponse> =
  s.enumOf<TaskTypeDescribeAuditTaskResponse>(TaskTypeDescribeAuditTaskResponse);
