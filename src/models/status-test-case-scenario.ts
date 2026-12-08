import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Provides the test case scenario status. Status is one of the following: PASS: Test passed. FAIL:
 * Test failed. PENDING: Test has not started running but is scheduled. RUNNING: Test is running.
 * STOPPING: Test is performing cleanup steps. You will see this status only if you stop a suite
 * run. STOPPED Test is stopped. You will see this status only if you stop a suite run.
 * PASS_WITH_WARNINGS: Test passed with warnings. ERORR: Test faced an error when running due to an
 * internal issue.
 */
export const StatusTestCaseScenario = {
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
export type StatusTestCaseScenario =
  | (typeof StatusTestCaseScenario)[keyof typeof StatusTestCaseScenario]
  | (string & {});

export const statusTestCaseScenarioSchema: EnumSchema<StatusTestCaseScenario> =
  s.enumOf<StatusTestCaseScenario>(StatusTestCaseScenario);
