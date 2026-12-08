import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  dataJobsIotJobExecutionSchema,
  type DataJobsIotJobExecution,
} from "./data-jobs-iot-job-execution.js";

export type StartNextPendingJobExecutionResponse = {
  execution?: DataJobsIotJobExecution;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const startNextPendingJobExecutionResponseSchema: Schema<StartNextPendingJobExecutionResponse> =
  s.object<StartNextPendingJobExecutionResponse>(
    {
      execution: s.optional(s.lazy(() => dataJobsIotJobExecutionSchema)),
    },
    { additionalProperties: s.json() },
  );
