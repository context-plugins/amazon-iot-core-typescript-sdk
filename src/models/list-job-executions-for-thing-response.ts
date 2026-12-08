import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  jobExecutionSummaryForThingSchema,
  type JobExecutionSummaryForThing,
} from "./job-execution-summary-for-thing.js";

export type ListJobExecutionsForThingResponse = {
  /** A list of job execution summaries. */
  executionSummaries?: JobExecutionSummaryForThing[];
  /** The token for the next set of results, or null if there are no additional results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listJobExecutionsForThingResponseSchema: Schema<ListJobExecutionsForThingResponse> =
  s.object<ListJobExecutionsForThingResponse>(
    {
      executionSummaries: s.optional(s.array(s.lazy(() => jobExecutionSummaryForThingSchema))),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
