import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateJobTemplateResponse = {
  /** The ARN of the job template. */
  jobTemplateArn?: string;
  /** The unique identifier of the job template. */
  jobTemplateId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createJobTemplateResponseSchema: Schema<CreateJobTemplateResponse> =
  s.object<CreateJobTemplateResponse>(
    {
      jobTemplateArn: s.optional(s.string()),
      jobTemplateId: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
