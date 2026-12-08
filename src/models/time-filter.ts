import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type TimeFilter = {
  /**
   * Filter to display command executions that started or completed only after a particular date and
   * time.
   */
  after?: string;
  /**
   * Filter to display command executions that started or completed only before a particular date
   * and time.
   */
  before?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const timeFilterSchema: Schema<TimeFilter> = s.object<TimeFilter>(
  {
    after: s.optional(s.string()),
    before: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
