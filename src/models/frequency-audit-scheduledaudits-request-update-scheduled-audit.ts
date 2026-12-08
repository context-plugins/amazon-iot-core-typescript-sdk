import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * How often the scheduled audit takes place, either DAILY, WEEKLY, BIWEEKLY, or MONTHLY. The start
 * time of each audit is determined by the system.
 */
export const FrequencyAuditScheduledauditsRequestUpdateScheduledAudit = {
  Daily: "DAILY",
  Weekly: "WEEKLY",
  Biweekly: "BIWEEKLY",
  Monthly: "MONTHLY",
} as const;
export type FrequencyAuditScheduledauditsRequestUpdateScheduledAudit =
  | (typeof FrequencyAuditScheduledauditsRequestUpdateScheduledAudit)[keyof typeof FrequencyAuditScheduledauditsRequestUpdateScheduledAudit]
  | (string & {});

export const frequencyAuditScheduledauditsRequestUpdateScheduledAuditSchema: EnumSchema<FrequencyAuditScheduledauditsRequestUpdateScheduledAudit> =
  s.enumOf<FrequencyAuditScheduledauditsRequestUpdateScheduledAudit>(
    FrequencyAuditScheduledauditsRequestUpdateScheduledAudit,
  );
