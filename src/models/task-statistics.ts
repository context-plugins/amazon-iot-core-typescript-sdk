import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type TaskStatistics = {
  /** The number of checks in this audit. */
  totalChecks?: number;
  /** The number of checks in progress. */
  inProgressChecks?: number;
  /** The number of checks waiting for data collection. */
  waitingForDataCollectionChecks?: number;
  /** The number of checks that found compliant resources. */
  compliantChecks?: number;
  /** The number of checks that found noncompliant resources. */
  nonCompliantChecks?: number;
  /** The number of checks. */
  failedChecks?: number;
  /** The number of checks that did not run because the audit was canceled. */
  canceledChecks?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const taskStatisticsSchema: Schema<TaskStatistics> = s.object<TaskStatistics>(
  {
    totalChecks: s.optional(s.int()),
    inProgressChecks: s.optional(s.int()),
    waitingForDataCollectionChecks: s.optional(s.int()),
    compliantChecks: s.optional(s.int()),
    nonCompliantChecks: s.optional(s.int()),
    failedChecks: s.optional(s.int()),
    canceledChecks: s.optional(s.int()),
  },
  { additionalProperties: s.json() },
);
