import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type TaskStatisticsForAuditCheck = {
  /** The total number of findings to which a task is being applied. */
  totalFindingsCount?: number;
  /** The number of findings for which at least one of the actions failed when applied. */
  failedFindingsCount?: number;
  /** The number of findings for which all mitigation actions succeeded when applied. */
  succeededFindingsCount?: number;
  /**
   * The number of findings skipped because of filter conditions provided in the parameters to the
   * command.
   */
  skippedFindingsCount?: number;
  /** The number of findings to which the mitigation action task was canceled when applied. */
  canceledFindingsCount?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const taskStatisticsForAuditCheckSchema: Schema<TaskStatisticsForAuditCheck> =
  s.object<TaskStatisticsForAuditCheck>(
    {
      totalFindingsCount: s.optional(s.int()),
      failedFindingsCount: s.optional(s.int()),
      succeededFindingsCount: s.optional(s.int()),
      skippedFindingsCount: s.optional(s.int()),
      canceledFindingsCount: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
