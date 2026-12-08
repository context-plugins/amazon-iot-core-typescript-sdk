import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { jobExecutionStateSchema, type JobExecutionState } from "./job-execution-state.js";

export type UpdateJobExecutionResponse = {
  executionState?: JobExecutionState;
  /** The contents of the Job Documents. */
  jobDocument?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateJobExecutionResponseSchema: Schema<UpdateJobExecutionResponse> =
  s.object<UpdateJobExecutionResponse>(
    {
      executionState: s.optional(s.lazy(() => jobExecutionStateSchema)),
      jobDocument: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
