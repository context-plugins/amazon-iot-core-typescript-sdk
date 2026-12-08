import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { suiteRunConfigurationSchema, type SuiteRunConfiguration } from "./suite-run-configuration.js";

export type SuiteDefinitionsSuiteRunsRequest = {
  /** Suite definition version of the test suite. */
  suiteDefinitionVersion?: string;
  suiteRunConfiguration: SuiteRunConfiguration;
  /** The tags to be attached to the suite run. */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const suiteDefinitionsSuiteRunsRequestSchema: Schema<SuiteDefinitionsSuiteRunsRequest> =
  s.object<SuiteDefinitionsSuiteRunsRequest>(
    {
      suiteDefinitionVersion: s.optional(s.string()),
      suiteRunConfiguration: suiteRunConfigurationSchema,
      tags: s.optional(s.record(s.string(), s.string())),
    },
    { additionalProperties: s.json() },
  );
