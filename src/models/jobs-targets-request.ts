import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type JobsTargetsRequest = {
  /** A list of thing group ARNs that define the targets of the job. */
  targets: string[];
  /** An optional comment string describing why the job was associated with the targets. */
  comment?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const jobsTargetsRequestSchema: Schema<JobsTargetsRequest> = s.object<JobsTargetsRequest>(
  {
    targets: s.array(s.string()),
    comment: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
