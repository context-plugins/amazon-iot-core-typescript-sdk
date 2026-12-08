import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const StatusListThingRegistrationTasks = {
  InProgress: "InProgress",
  Completed: "Completed",
  Failed: "Failed",
  Cancelled: "Cancelled",
  Cancelling: "Cancelling",
} as const;
export type StatusListThingRegistrationTasks =
  | (typeof StatusListThingRegistrationTasks)[keyof typeof StatusListThingRegistrationTasks]
  | (string & {});

export const statusListThingRegistrationTasksSchema: EnumSchema<StatusListThingRegistrationTasks> =
  s.enumOf<StatusListThingRegistrationTasks>(StatusListThingRegistrationTasks);
