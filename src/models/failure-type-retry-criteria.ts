import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of job execution failures that can initiate a job retry. */
export const FailureTypeRetryCriteria = {
  Failed: "FAILED",
  TimedOut: "TIMED_OUT",
  All: "ALL",
} as const;
export type FailureTypeRetryCriteria =
  | (typeof FailureTypeRetryCriteria)[keyof typeof FailureTypeRetryCriteria]
  | (string & {});

export const failureTypeRetryCriteriaSchema: EnumSchema<FailureTypeRetryCriteria> =
  s.enumOf<FailureTypeRetryCriteria>(FailureTypeRetryCriteria);
