import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  dayOfWeekAuditScheduledauditsRequestSchema,
  type DayOfWeekAuditScheduledauditsRequest,
} from "./day-of-week-audit-scheduledaudits-request.js";
import {
  frequencyAuditScheduledauditsRequestSchema,
  type FrequencyAuditScheduledauditsRequest,
} from "./frequency-audit-scheduledaudits-request.js";
import { tagSchema, type Tag } from "./tag.js";

export type AuditScheduledauditsRequest = {
  /**
   * How often the scheduled audit takes place, either DAILY, WEEKLY, BIWEEKLY or MONTHLY. The start
   * time of each audit is determined by the system.
   */
  frequency: FrequencyAuditScheduledauditsRequest;
  /**
   * The day of the month on which the scheduled audit takes place. This can be "1" through "31" or
   * "LAST". This field is required if the "frequency" parameter is set to MONTHLY. If days 29 to 31
   * are specified, and the month doesn't have that many days, the audit takes place on the LAST day
   * of the month.
   */
  dayOfMonth?: string;
  /**
   * The day of the week on which the scheduled audit takes place, either SUN, MON, TUE, WED, THU,
   * FRI, or SAT. This field is required if the frequency parameter is set to WEEKLY or BIWEEKLY.
   */
  dayOfWeek?: DayOfWeekAuditScheduledauditsRequest;
  /**
   * Which checks are performed during the scheduled audit. Checks must be enabled for your account.
   * (Use DescribeAccountAuditConfiguration to see the list of all checks, including those that are
   * enabled or use UpdateAccountAuditConfiguration to select which checks are enabled.)
   */
  targetCheckNames: string[];
  /** Metadata that can be used to manage the scheduled audit. */
  tags?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const auditScheduledauditsRequestSchema: Schema<AuditScheduledauditsRequest> =
  s.object<AuditScheduledauditsRequest>(
    {
      frequency: frequencyAuditScheduledauditsRequestSchema,
      dayOfMonth: s.optional(s.string()),
      dayOfWeek: s.optional(s.lazy(() => dayOfWeekAuditScheduledauditsRequestSchema)),
      targetCheckNames: s.array(s.string()),
      tags: s.optional(s.array(s.lazy(() => tagSchema))),
    },
    { additionalProperties: s.json() },
  );
