import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { testCaseRunSchema, type TestCaseRun } from "./test-case-run.js";

export type GroupResult = {
  /** Group result ID. */
  groupId?: string;
  /** Group Result Name. */
  groupName?: string;
  /** Tests under Group Result. */
  tests?: TestCaseRun[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const groupResultSchema: Schema<GroupResult> = s.object<GroupResult>(
  {
    groupId: s.optional(s.string()),
    groupName: s.optional(s.string()),
    tests: s.optional(s.array(s.lazy(() => testCaseRunSchema))),
  },
  { additionalProperties: s.json() },
);
