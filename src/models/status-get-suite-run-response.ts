import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Status for the test suite run. */
export const StatusGetSuiteRunResponse = {
  Pass: "PASS",
  Fail: "FAIL",
  Canceled: "CANCELED",
  Pending: "PENDING",
  Running: "RUNNING",
  Stopping: "STOPPING",
  Stopped: "STOPPED",
  PassWithWarnings: "PASS_WITH_WARNINGS",
  Error: "ERROR",
} as const;
export type StatusGetSuiteRunResponse =
  | (typeof StatusGetSuiteRunResponse)[keyof typeof StatusGetSuiteRunResponse]
  | (string & {});

export const statusGetSuiteRunResponseSchema: EnumSchema<StatusGetSuiteRunResponse> =
  s.enumOf<StatusGetSuiteRunResponse>(StatusGetSuiteRunResponse);
