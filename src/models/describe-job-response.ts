import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { jobSchema, type Job } from "./job.js";

export type DescribeJobResponse = {
  /** An S3 link to the job document. */
  documentSource?: string;
  job?: Job;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeJobResponseSchema: Schema<DescribeJobResponse> = s.object<DescribeJobResponse>(
  {
    documentSource: s.optional(s.string()),
    job: s.optional(s.lazy(() => jobSchema)),
  },
  { additionalProperties: s.json() },
);
