import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of this audit. One of "ON_DEMAND_AUDIT_TASK" or "SCHEDULED_AUDIT_TASK". */
export const TaskType = {
  OnDemandAuditTask: "ON_DEMAND_AUDIT_TASK",
  ScheduledAuditTask: "SCHEDULED_AUDIT_TASK",
} as const;
export type TaskType = (typeof TaskType)[keyof typeof TaskType] | (string & {});

export const taskTypeSchema: EnumSchema<TaskType> = s.enumOf<TaskType>(TaskType);
