import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The status of the command execution. After your devices receive the command and start performing
 * the operations specified in the command, it can use the UpdateCommandExecution MQTT API to update
 * the status information.
 */
export const StatusGetCommandExecutionResponse = {
  Created: "CREATED",
  InProgress: "IN_PROGRESS",
  Succeeded: "SUCCEEDED",
  Failed: "FAILED",
  Rejected: "REJECTED",
  TimedOut: "TIMED_OUT",
} as const;
export type StatusGetCommandExecutionResponse =
  | (typeof StatusGetCommandExecutionResponse)[keyof typeof StatusGetCommandExecutionResponse]
  | (string & {});

export const statusGetCommandExecutionResponseSchema: EnumSchema<StatusGetCommandExecutionResponse> =
  s.enumOf<StatusGetCommandExecutionResponse>(StatusGetCommandExecutionResponse);
