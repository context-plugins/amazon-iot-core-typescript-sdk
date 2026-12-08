import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { deviceUnderTestSchema, type DeviceUnderTest } from "./device-under-test.js";

export type SuiteRunConfiguration = {
  primaryDevice: DeviceUnderTest;
  /** Sets test case list. */
  selectedTestList?: string[];
  /** TRUE if multiple test suites run in parallel. */
  parallelRun?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const suiteRunConfigurationSchema: Schema<SuiteRunConfiguration> = s.object<SuiteRunConfiguration>(
  {
    primaryDevice: deviceUnderTestSchema,
    selectedTestList: s.optional(s.array(s.string())),
    parallelRun: s.optional(s.boolean()),
  },
  { additionalProperties: s.json() },
);
