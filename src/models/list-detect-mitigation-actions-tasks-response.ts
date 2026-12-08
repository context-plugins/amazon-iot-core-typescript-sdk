import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  detectMitigationActionsTaskSummarySchema,
  type DetectMitigationActionsTaskSummary,
} from "./detect-mitigation-actions-task-summary.js";

export type ListDetectMitigationActionsTasksResponse = {
  /** The collection of ML Detect mitigation tasks that matched the filter criteria. */
  tasks?: DetectMitigationActionsTaskSummary[];
  /**
   * A token that can be used to retrieve the next set of results, or null if there are no
   * additional results.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listDetectMitigationActionsTasksResponseSchema: Schema<ListDetectMitigationActionsTasksResponse> =
  s.object<ListDetectMitigationActionsTasksResponse>(
    {
      tasks: s.optional(s.array(s.lazy(() => detectMitigationActionsTaskSummarySchema))),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
