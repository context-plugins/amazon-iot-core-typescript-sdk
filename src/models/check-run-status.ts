import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The completion status of this check. One of "IN_PROGRESS", "WAITING_FOR_DATA_COLLECTION",
 * "CANCELED", "COMPLETED_COMPLIANT", "COMPLETED_NON_COMPLIANT", or "FAILED".
 */
export const CheckRunStatus = {
  InProgress: "IN_PROGRESS",
  WaitingForDataCollection: "WAITING_FOR_DATA_COLLECTION",
  Canceled: "CANCELED",
  CompletedCompliant: "COMPLETED_COMPLIANT",
  CompletedNonCompliant: "COMPLETED_NON_COMPLIANT",
  Failed: "FAILED",
} as const;
export type CheckRunStatus = (typeof CheckRunStatus)[keyof typeof CheckRunStatus] | (string & {});

export const checkRunStatusSchema: EnumSchema<CheckRunStatus> = s.enumOf<CheckRunStatus>(CheckRunStatus);
