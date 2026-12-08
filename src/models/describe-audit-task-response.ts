import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { auditCheckDetailsSchema, type AuditCheckDetails } from "./audit-check-details.js";
import { taskStatisticsSchema, type TaskStatistics } from "./task-statistics.js";
import {
  taskStatusDescribeAuditTaskResponseSchema,
  type TaskStatusDescribeAuditTaskResponse,
} from "./task-status-describe-audit-task-response.js";
import {
  taskTypeDescribeAuditTaskResponseSchema,
  type TaskTypeDescribeAuditTaskResponse,
} from "./task-type-describe-audit-task-response.js";

export type DescribeAuditTaskResponse = {
  /** The status of the audit: one of "IN_PROGRESS", "COMPLETED", "FAILED", or "CANCELED". */
  taskStatus?: TaskStatusDescribeAuditTaskResponse;
  /** The type of audit: "ON_DEMAND_AUDIT_TASK" or "SCHEDULED_AUDIT_TASK". */
  taskType?: TaskTypeDescribeAuditTaskResponse;
  /** The time the audit started. */
  taskStartTime?: Date;
  taskStatistics?: TaskStatistics;
  /** The name of the scheduled audit (only if the audit was a scheduled audit). */
  scheduledAuditName?: string;
  /** Detailed information about each check performed during this audit. */
  auditDetails?: Record<string, AuditCheckDetails>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeAuditTaskResponseSchema: Schema<DescribeAuditTaskResponse> =
  s.object<DescribeAuditTaskResponse>(
    {
      taskStatus: s.optional(s.lazy(() => taskStatusDescribeAuditTaskResponseSchema)),
      taskType: s.optional(s.lazy(() => taskTypeDescribeAuditTaskResponseSchema)),
      taskStartTime: s.optional(s.dateTime()),
      taskStatistics: s.optional(s.lazy(() => taskStatisticsSchema)),
      scheduledAuditName: s.optional(s.string()),
      auditDetails: s.optional(
        s.record(
          s.string(),
          s.lazy(() => auditCheckDetailsSchema),
        ),
      ),
    },
    { additionalProperties: s.json() },
  );
