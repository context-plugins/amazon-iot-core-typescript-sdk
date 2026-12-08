import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The day of the week on which the scheduled audit takes place, either SUN, MON, TUE, WED, THU,
 * FRI, or SAT. This field is required if the frequency parameter is set to WEEKLY or BIWEEKLY.
 */
export const DayOfWeekAuditScheduledauditsRequest = {
  Sun: "SUN",
  Mon: "MON",
  Tue: "TUE",
  Wed: "WED",
  Thu: "THU",
  Fri: "FRI",
  Sat: "SAT",
} as const;
export type DayOfWeekAuditScheduledauditsRequest =
  | (typeof DayOfWeekAuditScheduledauditsRequest)[keyof typeof DayOfWeekAuditScheduledauditsRequest]
  | (string & {});

export const dayOfWeekAuditScheduledauditsRequestSchema: EnumSchema<DayOfWeekAuditScheduledauditsRequest> =
  s.enumOf<DayOfWeekAuditScheduledauditsRequest>(DayOfWeekAuditScheduledauditsRequest);
