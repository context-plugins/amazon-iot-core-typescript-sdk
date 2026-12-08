import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { statusTestCaseScenarioSchema, type StatusTestCaseScenario } from "./status-test-case-scenario.js";
import { testCaseScenarioTypeSchema, type TestCaseScenarioType } from "./test-case-scenario-type.js";

export type TestCaseScenario = {
  /** Provides test case scenario ID. */
  testCaseScenarioId?: string;
  /** Provides test case scenario type. Type is one of the following: Advanced Basic */
  testCaseScenarioType?: TestCaseScenarioType;
  /**
   * Provides the test case scenario status. Status is one of the following: PASS: Test passed.
   * FAIL: Test failed. PENDING: Test has not started running but is scheduled. RUNNING: Test is
   * running. STOPPING: Test is performing cleanup steps. You will see this status only if you stop
   * a suite run. STOPPED Test is stopped. You will see this status only if you stop a suite run.
   * PASS_WITH_WARNINGS: Test passed with warnings. ERORR: Test faced an error when running due to
   * an internal issue.
   */
  status?: StatusTestCaseScenario;
  /** Provides test case scenario failure result. */
  failure?: string;
  /** Provides test case scenario system messages if any. */
  systemMessage?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const testCaseScenarioSchema: Schema<TestCaseScenario> = s.object<TestCaseScenario>(
  {
    testCaseScenarioId: s.optional(s.string()),
    testCaseScenarioType: s.optional(s.lazy(() => testCaseScenarioTypeSchema)),
    status: s.optional(s.lazy(() => statusTestCaseScenarioSchema)),
    failure: s.optional(s.string()),
    systemMessage: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
