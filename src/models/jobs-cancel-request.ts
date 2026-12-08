import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type JobsCancelRequest = {
  /** (Optional)A reason code string that explains why the job was canceled. */
  reasonCode?: string;
  /** An optional comment string describing why the job was canceled. */
  comment?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const jobsCancelRequestSchema: Schema<JobsCancelRequest> = s.object<JobsCancelRequest>(
  {
    reasonCode: s.optional(s.string()),
    comment: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
