import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  detectMitigationActionsTaskSummarySchema,
  type DetectMitigationActionsTaskSummary,
} from "./detect-mitigation-actions-task-summary.js";

export type DescribeDetectMitigationActionsTaskResponse = {
  taskSummary?: DetectMitigationActionsTaskSummary;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeDetectMitigationActionsTaskResponseSchema: Schema<DescribeDetectMitigationActionsTaskResponse> =
  s.object<DescribeDetectMitigationActionsTaskResponse>(
    {
      taskSummary: s.optional(s.lazy(() => detectMitigationActionsTaskSummarySchema)),
    },
    { additionalProperties: s.json() },
  );
