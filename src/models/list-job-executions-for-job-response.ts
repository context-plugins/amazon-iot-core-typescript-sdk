import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  jobExecutionSummaryForJobSchema,
  type JobExecutionSummaryForJob,
} from "./job-execution-summary-for-job.js";

export type ListJobExecutionsForJobResponse = {
  /** A list of job execution summaries. */
  executionSummaries?: JobExecutionSummaryForJob[];
  /** The token for the next set of results, or null if there are no additional results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listJobExecutionsForJobResponseSchema: Schema<ListJobExecutionsForJobResponse> =
  s.object<ListJobExecutionsForJobResponse>(
    {
      executionSummaries: s.optional(s.array(s.lazy(() => jobExecutionSummaryForJobSchema))),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
