import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of job execution failures that can initiate a job abort. */
export const FailureType = {
  Failed: "FAILED",
  Rejected: "REJECTED",
  TimedOut: "TIMED_OUT",
  All: "ALL",
} as const;
export type FailureType = (typeof FailureType)[keyof typeof FailureType] | (string & {});

export const failureTypeSchema: EnumSchema<FailureType> = s.enumOf<FailureType>(FailureType);
