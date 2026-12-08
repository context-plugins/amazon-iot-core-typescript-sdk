import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the request. */
export const StatusAwsIoTTasksApi = {
  Pending: "PENDING",
  InProgress: "IN_PROGRESS",
  FirstRetry: "FIRST_RETRY",
  SecondRetry: "SECOND_RETRY",
  Completed: "COMPLETED",
  Failed: "FAILED",
} as const;
export type StatusAwsIoTTasksApi =
  | (typeof StatusAwsIoTTasksApi)[keyof typeof StatusAwsIoTTasksApi]
  | (string & {});

export const statusAwsIoTTasksApiSchema: EnumSchema<StatusAwsIoTTasksApi> =
  s.enumOf<StatusAwsIoTTasksApi>(StatusAwsIoTTasksApi);
