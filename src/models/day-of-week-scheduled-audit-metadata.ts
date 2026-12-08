import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The day of the week on which the scheduled audit is run (if the frequency is "WEEKLY" or
 * "BIWEEKLY").
 */
export const DayOfWeekScheduledAuditMetadata = {
  Sun: "SUN",
  Mon: "MON",
  Tue: "TUE",
  Wed: "WED",
  Thu: "THU",
  Fri: "FRI",
  Sat: "SAT",
} as const;
export type DayOfWeekScheduledAuditMetadata =
  | (typeof DayOfWeekScheduledAuditMetadata)[keyof typeof DayOfWeekScheduledAuditMetadata]
  | (string & {});

export const dayOfWeekScheduledAuditMetadataSchema: EnumSchema<DayOfWeekScheduledAuditMetadata> =
  s.enumOf<DayOfWeekScheduledAuditMetadata>(DayOfWeekScheduledAuditMetadata);
