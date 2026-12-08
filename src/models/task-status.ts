import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current state of the audit mitigation actions task. */
export const TaskStatus = {
  InProgress: "IN_PROGRESS",
  Completed: "COMPLETED",
  Failed: "FAILED",
  Canceled: "CANCELED",
} as const;
export type TaskStatus = (typeof TaskStatus)[keyof typeof TaskStatus] | (string & {});

export const taskStatusSchema: EnumSchema<TaskStatus> = s.enumOf<TaskStatus>(TaskStatus);
