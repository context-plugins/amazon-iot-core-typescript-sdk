import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  detectMitigationActionsTaskTargetSchema,
  type DetectMitigationActionsTaskTarget,
} from "./detect-mitigation-actions-task-target.js";
import {
  violationEventOccurrenceRangeSchema,
  type ViolationEventOccurrenceRange,
} from "./violation-event-occurrence-range.js";

export type DetectMitigationactionsTasksRequest = {
  target: DetectMitigationActionsTaskTarget;
  /** The actions to be performed when a device has unexpected behavior. */
  actions: string[];
  violationEventOccurrenceRange?: ViolationEventOccurrenceRange;
  /** Specifies to list only active violations. */
  includeOnlyActiveViolations?: boolean;
  /** Specifies to include suppressed alerts. */
  includeSuppressedAlerts?: boolean;
  /**
   * Each mitigation action task must have a unique client request token. If you try to create a new
   * task with the same token as a task that already exists, an exception occurs. If you omit this
   * value, Amazon Web Services SDKs will automatically generate a unique client request.
   */
  clientRequestToken: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const detectMitigationactionsTasksRequestSchema: Schema<DetectMitigationactionsTasksRequest> =
  s.object<DetectMitigationactionsTasksRequest>(
    {
      target: detectMitigationActionsTaskTargetSchema,
      actions: s.array(s.string()),
      violationEventOccurrenceRange: s.optional(s.lazy(() => violationEventOccurrenceRangeSchema)),
      includeOnlyActiveViolations: s.optional(s.boolean()),
      includeSuppressedAlerts: s.optional(s.boolean()),
      clientRequestToken: s.string(),
    },
    { additionalProperties: s.json() },
  );
