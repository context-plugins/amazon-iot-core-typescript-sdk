import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { jobExecutionSummarySchema, type JobExecutionSummary } from "./job-execution-summary.js";

export type JobExecutionSummaryForThing = {
  /** The unique identifier you assigned to this job when it was created. */
  jobId?: string;
  jobExecutionSummary?: JobExecutionSummary;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const jobExecutionSummaryForThingSchema: Schema<JobExecutionSummaryForThing> =
  s.object<JobExecutionSummaryForThing>(
    {
      jobId: s.optional(s.string()),
      jobExecutionSummary: s.optional(s.lazy(() => jobExecutionSummarySchema)),
    },
    { additionalProperties: s.json() },
  );
