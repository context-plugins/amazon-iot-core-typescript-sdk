import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ScheduledJobRollout = {
  /** Displays the start times of the next seven maintenance window occurrences. */
  startTime?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const scheduledJobRolloutSchema: Schema<ScheduledJobRollout> = s.object<ScheduledJobRollout>(
  {
    startTime: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
