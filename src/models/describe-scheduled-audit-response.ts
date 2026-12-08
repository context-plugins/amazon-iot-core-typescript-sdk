import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dayOfWeekSchema, type DayOfWeek } from "./day-of-week.js";
import { frequencySchema, type Frequency } from "./frequency.js";

export type DescribeScheduledAuditResponse = {
  /**
   * How often the scheduled audit takes place, either one of DAILY, WEEKLY, BIWEEKLY, or MONTHLY.
   * The start time of each audit is determined by the system.
   */
  frequency?: Frequency;
  /**
   * The day of the month on which the scheduled audit takes place. This is will be 1 through 31 or
   * LAST. If days 29-31 are specified, and the month does not have that many days, the audit takes
   * place on the LAST day of the month.
   */
  dayOfMonth?: string;
  /**
   * The day of the week on which the scheduled audit takes place, either one of SUN, MON, TUE, WED,
   * THU, FRI, or SAT.
   */
  dayOfWeek?: DayOfWeek;
  /**
   * Which checks are performed during the scheduled audit. Checks must be enabled for your account.
   * (Use DescribeAccountAuditConfiguration to see the list of all checks, including those that are
   * enabled or use UpdateAccountAuditConfiguration to select which checks are enabled.)
   */
  targetCheckNames?: string[];
  /** The name of the scheduled audit. */
  scheduledAuditName?: string;
  /** The ARN of the scheduled audit. */
  scheduledAuditArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeScheduledAuditResponseSchema: Schema<DescribeScheduledAuditResponse> =
  s.object<DescribeScheduledAuditResponse>(
    {
      frequency: s.optional(s.lazy(() => frequencySchema)),
      dayOfMonth: s.optional(s.string()),
      dayOfWeek: s.optional(s.lazy(() => dayOfWeekSchema)),
      targetCheckNames: s.optional(s.array(s.string())),
      scheduledAuditName: s.optional(s.string()),
      scheduledAuditArn: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
