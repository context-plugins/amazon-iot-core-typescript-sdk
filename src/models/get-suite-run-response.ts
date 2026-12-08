import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusGetSuiteRunResponseSchema,
  type StatusGetSuiteRunResponse,
} from "./status-get-suite-run-response.js";
import { suiteRunConfigurationSchema, type SuiteRunConfiguration } from "./suite-run-configuration.js";
import { testResultSchema, type TestResult } from "./test-result.js";

export type GetSuiteRunResponse = {
  /** Suite definition ID for the test suite run. */
  suiteDefinitionId?: string;
  /** Suite definition version for the test suite run. */
  suiteDefinitionVersion?: string;
  /** Suite run ID for the test suite run. */
  suiteRunId?: string;
  /** The ARN of the suite run. */
  suiteRunArn?: string;
  suiteRunConfiguration?: SuiteRunConfiguration;
  testResult?: TestResult;
  /** Date (in Unix epoch time) when the test suite run started. */
  startTime?: Date;
  /** Date (in Unix epoch time) when the test suite run ended. */
  endTime?: Date;
  /** Status for the test suite run. */
  status?: StatusGetSuiteRunResponse;
  /** Error reason for any test suite run failure. */
  errorReason?: string;
  /** The tags attached to the suite run. */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getSuiteRunResponseSchema: Schema<GetSuiteRunResponse> = s.object<GetSuiteRunResponse>(
  {
    suiteDefinitionId: s.optional(s.string()),
    suiteDefinitionVersion: s.optional(s.string()),
    suiteRunId: s.optional(s.string()),
    suiteRunArn: s.optional(s.string()),
    suiteRunConfiguration: s.optional(s.lazy(() => suiteRunConfigurationSchema)),
    testResult: s.optional(s.lazy(() => testResultSchema)),
    startTime: s.optional(s.dateTime()),
    endTime: s.optional(s.dateTime()),
    status: s.optional(s.lazy(() => statusGetSuiteRunResponseSchema)),
    errorReason: s.optional(s.string()),
    tags: s.optional(s.record(s.string(), s.string())),
  },
  { additionalProperties: s.json() },
);
