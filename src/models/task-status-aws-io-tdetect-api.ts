import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the task. */
export const TaskStatusAwsIoTDetectApi = {
  InProgress: "IN_PROGRESS",
  Successful: "SUCCESSFUL",
  Failed: "FAILED",
  Canceled: "CANCELED",
} as const;
export type TaskStatusAwsIoTDetectApi =
  | (typeof TaskStatusAwsIoTDetectApi)[keyof typeof TaskStatusAwsIoTDetectApi]
  | (string & {});

export const taskStatusAwsIoTDetectApiSchema: EnumSchema<TaskStatusAwsIoTDetectApi> =
  s.enumOf<TaskStatusAwsIoTDetectApi>(TaskStatusAwsIoTDetectApi);
