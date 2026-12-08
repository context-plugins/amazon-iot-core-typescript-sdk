import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AssociateTargetsWithJobResponse = {
  /** An ARN identifying the job. */
  jobArn?: string;
  /** The unique identifier you assigned to this job when it was created. */
  jobId?: string;
  /** A short text description of the job. */
  description?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const associateTargetsWithJobResponseSchema: Schema<AssociateTargetsWithJobResponse> =
  s.object<AssociateTargetsWithJobResponse>(
    {
      jobArn: s.optional(s.string()),
      jobId: s.optional(s.string()),
      description: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
