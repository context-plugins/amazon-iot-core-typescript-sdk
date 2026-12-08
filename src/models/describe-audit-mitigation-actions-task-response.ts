import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  auditMitigationActionsTaskTargetSchema,
  type AuditMitigationActionsTaskTarget,
} from "./audit-mitigation-actions-task-target.js";
import { mitigationActionSchema, type MitigationAction } from "./mitigation-action.js";
import {
  taskStatisticsForAuditCheckSchema,
  type TaskStatisticsForAuditCheck,
} from "./task-statistics-for-audit-check.js";
import {
  taskStatusDescribeAuditMitigationActionsTaskResponseSchema,
  type TaskStatusDescribeAuditMitigationActionsTaskResponse,
} from "./task-status-describe-audit-mitigation-actions-task-response.js";

export type DescribeAuditMitigationActionsTaskResponse = {
  /** The current status of the task. */
  taskStatus?: TaskStatusDescribeAuditMitigationActionsTaskResponse;
  /** The date and time when the task was started. */
  startTime?: Date;
  /** The date and time when the task was completed or canceled. */
  endTime?: Date;
  /**
   * Aggregate counts of the results when the mitigation tasks were applied to the findings for this
   * audit mitigation actions task.
   */
  taskStatistics?: Record<string, TaskStatisticsForAuditCheck>;
  target?: AuditMitigationActionsTaskTarget;
  /** Specifies the mitigation actions that should be applied to specific audit checks. */
  auditCheckToActionsMapping?: Record<string, unknown>;
  /**
   * Specifies the mitigation actions and their parameters that are applied as part of this task.
   */
  actionsDefinition?: MitigationAction[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeAuditMitigationActionsTaskResponseSchema: Schema<DescribeAuditMitigationActionsTaskResponse> =
  s.object<DescribeAuditMitigationActionsTaskResponse>(
    {
      taskStatus: s.optional(s.lazy(() => taskStatusDescribeAuditMitigationActionsTaskResponseSchema)),
      startTime: s.optional(s.dateTime()),
      endTime: s.optional(s.dateTime()),
      taskStatistics: s.optional(
        s.record(
          s.string(),
          s.lazy(() => taskStatisticsForAuditCheckSchema),
        ),
      ),
      target: s.optional(s.lazy(() => auditMitigationActionsTaskTargetSchema)),
      auditCheckToActionsMapping: s.optional(s.record(s.string(), s.unknown())),
      actionsDefinition: s.optional(s.array(s.lazy(() => mitigationActionSchema))),
    },
    { additionalProperties: s.json() },
  );
