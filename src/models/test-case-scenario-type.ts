import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Provides test case scenario type. Type is one of the following: Advanced Basic */
export const TestCaseScenarioType = {
  Advanced: "Advanced",
  Basic: "Basic",
} as const;
export type TestCaseScenarioType =
  | (typeof TestCaseScenarioType)[keyof typeof TestCaseScenarioType]
  | (string & {});

export const testCaseScenarioTypeSchema: EnumSchema<TestCaseScenarioType> =
  s.enumOf<TestCaseScenarioType>(TestCaseScenarioType);
