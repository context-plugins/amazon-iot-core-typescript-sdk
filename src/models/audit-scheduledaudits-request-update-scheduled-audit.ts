import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  dayOfWeekAuditScheduledauditsRequestUpdateScheduledAuditSchema,
  type DayOfWeekAuditScheduledauditsRequestUpdateScheduledAudit,
} from "./day-of-week-audit-scheduledaudits-request-update-scheduled-audit.js";
import {
  frequencyAuditScheduledauditsRequestUpdateScheduledAuditSchema,
  type FrequencyAuditScheduledauditsRequestUpdateScheduledAudit,
} from "./frequency-audit-scheduledaudits-request-update-scheduled-audit.js";

export type AuditScheduledauditsRequestUpdateScheduledAudit = {
  /**
   * How often the scheduled audit takes place, either DAILY, WEEKLY, BIWEEKLY, or MONTHLY. The
   * start time of each audit is determined by the system.
   */
  frequency?: FrequencyAuditScheduledauditsRequestUpdateScheduledAudit;
  /**
   * The day of the month on which the scheduled audit takes place. This can be 1 through 31 or
   * LAST. This field is required if the frequency parameter is set to MONTHLY. If days 29-31 are
   * specified, and the month does not have that many days, the audit takes place on the "LAST" day
   * of the month.
   */
  dayOfMonth?: string;
  /**
   * The day of the week on which the scheduled audit takes place. This can be one of SUN, MON, TUE,
   * WED, THU, FRI, or SAT. This field is required if the "frequency" parameter is set to WEEKLY or
   * BIWEEKLY.
   */
  dayOfWeek?: DayOfWeekAuditScheduledauditsRequestUpdateScheduledAudit;
  /**
   * Which checks are performed during the scheduled audit. Checks must be enabled for your account.
   * (Use DescribeAccountAuditConfiguration to see the list of all checks, including those that are
   * enabled or use UpdateAccountAuditConfiguration to select which checks are enabled.)
   */
  targetCheckNames?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const auditScheduledauditsRequestUpdateScheduledAuditSchema: Schema<AuditScheduledauditsRequestUpdateScheduledAudit> =
  s.object<AuditScheduledauditsRequestUpdateScheduledAudit>(
    {
      frequency: s.optional(s.lazy(() => frequencyAuditScheduledauditsRequestUpdateScheduledAuditSchema)),
      dayOfMonth: s.optional(s.string()),
      dayOfWeek: s.optional(s.lazy(() => dayOfWeekAuditScheduledauditsRequestUpdateScheduledAuditSchema)),
      targetCheckNames: s.optional(s.array(s.string())),
    },
    { additionalProperties: s.json() },
  );
