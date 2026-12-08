import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { jobExecutionSummarySchema, type JobExecutionSummary } from "./job-execution-summary.js";

export type JobExecutionSummaryForJob = {
  /** The ARN of the thing on which the job execution is running. */
  thingArn?: string;
  jobExecutionSummary?: JobExecutionSummary;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const jobExecutionSummaryForJobSchema: Schema<JobExecutionSummaryForJob> =
  s.object<JobExecutionSummaryForJob>(
    {
      thingArn: s.optional(s.string()),
      jobExecutionSummary: s.optional(s.lazy(() => jobExecutionSummarySchema)),
    },
    { additionalProperties: s.json() },
  );
