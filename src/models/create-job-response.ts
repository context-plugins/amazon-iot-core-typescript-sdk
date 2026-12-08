import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateJobResponse = {
  /** The job ARN. */
  jobArn?: string;
  /** The unique identifier you assigned to this job. */
  jobId?: string;
  /** The job description. */
  description?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createJobResponseSchema: Schema<CreateJobResponse> = s.object<CreateJobResponse>(
  {
    jobArn: s.optional(s.string()),
    jobId: s.optional(s.string()),
    description: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
