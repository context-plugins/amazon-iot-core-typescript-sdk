import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  dayOfWeekScheduledAuditMetadataSchema,
  type DayOfWeekScheduledAuditMetadata,
} from "./day-of-week-scheduled-audit-metadata.js";
import {
  frequencyScheduledAuditMetadataSchema,
  type FrequencyScheduledAuditMetadata,
} from "./frequency-scheduled-audit-metadata.js";

export type ScheduledAuditMetadata = {
  /** The name of the scheduled audit. */
  scheduledAuditName?: string;
  /** The ARN of the scheduled audit. */
  scheduledAuditArn?: string;
  /** How often the scheduled audit occurs. */
  frequency?: FrequencyScheduledAuditMetadata;
  /**
   * The day of the month on which the scheduled audit is run (if the frequency is "MONTHLY"). If
   * days 29-31 are specified, and the month does not have that many days, the audit takes place on
   * the "LAST" day of the month.
   */
  dayOfMonth?: string;
  /**
   * The day of the week on which the scheduled audit is run (if the frequency is "WEEKLY" or
   * "BIWEEKLY").
   */
  dayOfWeek?: DayOfWeekScheduledAuditMetadata;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const scheduledAuditMetadataSchema: Schema<ScheduledAuditMetadata> = s.object<ScheduledAuditMetadata>(
  {
    scheduledAuditName: s.optional(s.string()),
    scheduledAuditArn: s.optional(s.string()),
    frequency: s.optional(s.lazy(() => frequencyScheduledAuditMetadataSchema)),
    dayOfMonth: s.optional(s.string()),
    dayOfWeek: s.optional(s.lazy(() => dayOfWeekScheduledAuditMetadataSchema)),
  },
  { additionalProperties: s.json() },
);
