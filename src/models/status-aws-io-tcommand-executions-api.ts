import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the command executions. */
export const StatusAwsIoTCommandExecutionsApi = {
  Created: "CREATED",
  InProgress: "IN_PROGRESS",
  Succeeded: "SUCCEEDED",
  Failed: "FAILED",
  Rejected: "REJECTED",
  TimedOut: "TIMED_OUT",
} as const;
export type StatusAwsIoTCommandExecutionsApi =
  | (typeof StatusAwsIoTCommandExecutionsApi)[keyof typeof StatusAwsIoTCommandExecutionsApi]
  | (string & {});

export const statusAwsIoTCommandExecutionsApiSchema: EnumSchema<StatusAwsIoTCommandExecutionsApi> =
  s.enumOf<StatusAwsIoTCommandExecutionsApi>(StatusAwsIoTCommandExecutionsApi);
