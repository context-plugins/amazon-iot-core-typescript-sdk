import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * List all command executions for the device that have a particular status. For example, you can
 * filter the list to display only command executions that have failed or timed out.
 */
export const StatusCommandExecutionsRequest = {
  Created: "CREATED",
  InProgress: "IN_PROGRESS",
  Succeeded: "SUCCEEDED",
  Failed: "FAILED",
  Rejected: "REJECTED",
  TimedOut: "TIMED_OUT",
} as const;
export type StatusCommandExecutionsRequest =
  | (typeof StatusCommandExecutionsRequest)[keyof typeof StatusCommandExecutionsRequest]
  | (string & {});

export const statusCommandExecutionsRequestSchema: EnumSchema<StatusCommandExecutionsRequest> =
  s.enumOf<StatusCommandExecutionsRequest>(StatusCommandExecutionsRequest);
