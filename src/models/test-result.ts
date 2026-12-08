import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { groupResultSchema, type GroupResult } from "./group-result.js";

export type TestResult = {
  /** Show each group of test results. */
  groups?: GroupResult[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const testResultSchema: Schema<TestResult> = s.object<TestResult>(
  {
    groups: s.optional(s.array(s.lazy(() => groupResultSchema))),
  },
  { additionalProperties: s.json() },
);
