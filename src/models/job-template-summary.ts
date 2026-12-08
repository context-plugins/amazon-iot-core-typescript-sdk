import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type JobTemplateSummary = {
  /** The ARN of the job template. */
  jobTemplateArn?: string;
  /** The unique identifier of the job template. */
  jobTemplateId?: string;
  /** A description of the job template. */
  description?: string;
  /** The time, in seconds since the epoch, when the job template was created. */
  createdAt?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const jobTemplateSummarySchema: Schema<JobTemplateSummary> = s.object<JobTemplateSummary>(
  {
    jobTemplateArn: s.optional(s.string()),
    jobTemplateId: s.optional(s.string()),
    description: s.optional(s.string()),
    createdAt: s.optional(s.dateTime()),
  },
  { additionalProperties: s.json() },
);
