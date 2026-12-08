import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { jobTemplateSummarySchema, type JobTemplateSummary } from "./job-template-summary.js";

export type ListJobTemplatesResponse = {
  /** A list of objects that contain information about the job templates. */
  jobTemplates?: JobTemplateSummary[];
  /** The token for the next set of results, or null if there are no additional results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listJobTemplatesResponseSchema: Schema<ListJobTemplatesResponse> =
  s.object<ListJobTemplatesResponse>(
    {
      jobTemplates: s.optional(s.array(s.lazy(() => jobTemplateSummarySchema))),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
