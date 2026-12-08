import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusAwsIoTSuiterunsApiSchema,
  type StatusAwsIoTSuiterunsApi,
} from "./status-aws-io-tsuiteruns-api.js";
import { testCaseScenarioSchema, type TestCaseScenario } from "./test-case-scenario.js";

export type TestCaseRun = {
  /** Provides the test case run ID. */
  testCaseRunId?: string;
  /** Provides the test case run definition ID. */
  testCaseDefinitionId?: string;
  /** Provides the test case run definition name. */
  testCaseDefinitionName?: string;
  /**
   * Provides the test case run status. Status is one of the following: PASS: Test passed. FAIL:
   * Test failed. PENDING: Test has not started running but is scheduled. RUNNING: Test is running.
   * STOPPING: Test is performing cleanup steps. You will see this status only if you stop a suite
   * run. STOPPED Test is stopped. You will see this status only if you stop a suite run.
   * PASS_WITH_WARNINGS: Test passed with warnings. ERORR: Test faced an error when running due to
   * an internal issue.
   */
  status?: StatusAwsIoTSuiterunsApi;
  /** Provides test case run start time. */
  startTime?: Date;
  /** Provides test case run end time. */
  endTime?: Date;
  /** Provides test case run log URL. */
  logUrl?: string;
  /** Provides test case run warnings. */
  warnings?: string;
  /** Provides test case run failure result. */
  failure?: string;
  /** Provides the test scenarios for the test case run. */
  testScenarios?: TestCaseScenario[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const testCaseRunSchema: Schema<TestCaseRun> = s.object<TestCaseRun>(
  {
    testCaseRunId: s.optional(s.string()),
    testCaseDefinitionId: s.optional(s.string()),
    testCaseDefinitionName: s.optional(s.string()),
    status: s.optional(s.lazy(() => statusAwsIoTSuiterunsApiSchema)),
    startTime: s.optional(s.dateTime()),
    endTime: s.optional(s.dateTime()),
    logUrl: s.optional(s.string()),
    warnings: s.optional(s.string()),
    failure: s.optional(s.string()),
    testScenarios: s.optional(s.array(s.lazy(() => testCaseScenarioSchema))),
  },
  { additionalProperties: s.json() },
);
