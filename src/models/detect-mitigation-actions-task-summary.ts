import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  detectMitigationActionsTaskStatisticsSchema,
  type DetectMitigationActionsTaskStatistics,
} from "./detect-mitigation-actions-task-statistics.js";
import {
  detectMitigationActionsTaskTargetSchema,
  type DetectMitigationActionsTaskTarget,
} from "./detect-mitigation-actions-task-target.js";
import { mitigationActionSchema, type MitigationAction } from "./mitigation-action.js";
import {
  taskStatusAwsIoTDetectApiSchema,
  type TaskStatusAwsIoTDetectApi,
} from "./task-status-aws-io-tdetect-api.js";
import {
  violationEventOccurrenceRangeSchema,
  type ViolationEventOccurrenceRange,
} from "./violation-event-occurrence-range.js";

export type DetectMitigationActionsTaskSummary = {
  /** The unique identifier of the task. */
  taskId?: string;
  /** The status of the task. */
  taskStatus?: TaskStatusAwsIoTDetectApi;
  /** The date the task started. */
  taskStartTime?: Date;
  /** The date the task ended. */
  taskEndTime?: Date;
  target?: DetectMitigationActionsTaskTarget;
  violationEventOccurrenceRange?: ViolationEventOccurrenceRange;
  /** Includes only active violations. */
  onlyActiveViolationsIncluded?: boolean;
  /** Includes suppressed alerts. */
  suppressedAlertsIncluded?: boolean;
  /** The definition of the actions. */
  actionsDefinition?: MitigationAction[];
  taskStatistics?: DetectMitigationActionsTaskStatistics;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const detectMitigationActionsTaskSummarySchema: Schema<DetectMitigationActionsTaskSummary> =
  s.object<DetectMitigationActionsTaskSummary>(
    {
      taskId: s.optional(s.string()),
      taskStatus: s.optional(s.lazy(() => taskStatusAwsIoTDetectApiSchema)),
      taskStartTime: s.optional(s.dateTime()),
      taskEndTime: s.optional(s.dateTime()),
      target: s.optional(s.lazy(() => detectMitigationActionsTaskTargetSchema)),
      violationEventOccurrenceRange: s.optional(s.lazy(() => violationEventOccurrenceRangeSchema)),
      onlyActiveViolationsIncluded: s.optional(s.boolean()),
      suppressedAlertsIncluded: s.optional(s.boolean()),
      actionsDefinition: s.optional(s.array(s.lazy(() => mitigationActionSchema))),
      taskStatistics: s.optional(s.lazy(() => detectMitigationActionsTaskStatisticsSchema)),
    },
    { additionalProperties: s.json() },
  );
