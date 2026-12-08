import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusSuiteRunInformationSchema,
  type StatusSuiteRunInformation,
} from "./status-suite-run-information.js";

export type SuiteRunInformation = {
  /** Suite definition ID of the suite run. */
  suiteDefinitionId?: string;
  /** Suite definition version of the suite run. */
  suiteDefinitionVersion?: string;
  /** Suite definition name of the suite run. */
  suiteDefinitionName?: string;
  /** Suite run ID of the suite run. */
  suiteRunId?: string;
  /** Date (in Unix epoch time) when the suite run was created. */
  createdAt?: Date;
  /** Date (in Unix epoch time) when the suite run was started. */
  startedAt?: Date;
  /** Date (in Unix epoch time) when the suite run ended. */
  endAt?: Date;
  /** Status of the suite run. */
  status?: StatusSuiteRunInformation;
  /** Number of test cases that passed in the suite run. */
  passed?: number;
  /** Number of test cases that failed in the suite run. */
  failed?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const suiteRunInformationSchema: Schema<SuiteRunInformation> = s.object<SuiteRunInformation>(
  {
    suiteDefinitionId: s.optional(s.string()),
    suiteDefinitionVersion: s.optional(s.string()),
    suiteDefinitionName: s.optional(s.string()),
    suiteRunId: s.optional(s.string()),
    createdAt: s.optional(s.dateTime()),
    startedAt: s.optional(s.dateTime()),
    endAt: s.optional(s.dateTime()),
    status: s.optional(s.lazy(() => statusSuiteRunInformationSchema)),
    passed: s.optional(s.int()),
    failed: s.optional(s.int()),
  },
  { additionalProperties: s.json() },
);
