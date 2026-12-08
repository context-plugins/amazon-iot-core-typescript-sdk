import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const TaskTypeListAuditTasks = {
  OnDemandAuditTask: "ON_DEMAND_AUDIT_TASK",
  ScheduledAuditTask: "SCHEDULED_AUDIT_TASK",
} as const;
export type TaskTypeListAuditTasks =
  | (typeof TaskTypeListAuditTasks)[keyof typeof TaskTypeListAuditTasks]
  | (string & {});

export const taskTypeListAuditTasksSchema: EnumSchema<TaskTypeListAuditTasks> =
  s.enumOf<TaskTypeListAuditTasks>(TaskTypeListAuditTasks);
