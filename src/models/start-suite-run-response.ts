import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type StartSuiteRunResponse = {
  /** Suite Run ID of the started suite run. */
  suiteRunId?: string;
  /** Amazon Resource Name (ARN) of the started suite run. */
  suiteRunArn?: string;
  /** Starts a Device Advisor test suite run based on suite create time. */
  createdAt?: Date;
  /** The response of an Device Advisor test endpoint. */
  endpoint?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const startSuiteRunResponseSchema: Schema<StartSuiteRunResponse> = s.object<StartSuiteRunResponse>(
  {
    suiteRunId: s.optional(s.string()),
    suiteRunArn: s.optional(s.string()),
    createdAt: s.optional(s.dateTime()),
    endpoint: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
