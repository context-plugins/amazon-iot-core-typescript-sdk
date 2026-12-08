import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { jobExecutionSchema, type JobExecution } from "./job-execution.js";

export type DescribeJobExecutionResponse = {
  execution?: JobExecution;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeJobExecutionResponseSchema: Schema<DescribeJobExecutionResponse> =
  s.object<DescribeJobExecutionResponse>(
    {
      execution: s.optional(s.lazy(() => jobExecutionSchema)),
    },
    { additionalProperties: s.json() },
  );
