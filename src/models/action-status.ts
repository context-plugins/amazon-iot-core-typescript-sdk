import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const ActionStatus = {
  InProgress: "IN_PROGRESS",
  Completed: "COMPLETED",
  Failed: "FAILED",
  Canceled: "CANCELED",
  Skipped: "SKIPPED",
  Pending: "PENDING",
} as const;
export type ActionStatus = (typeof ActionStatus)[keyof typeof ActionStatus] | (string & {});

export const actionStatusSchema: EnumSchema<ActionStatus> = s.enumOf<ActionStatus>(ActionStatus);
