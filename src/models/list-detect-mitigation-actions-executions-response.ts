import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  detectMitigationActionExecutionSchema,
  type DetectMitigationActionExecution,
} from "./detect-mitigation-action-execution.js";

export type ListDetectMitigationActionsExecutionsResponse = {
  /** List of actions executions. */
  actionsExecutions?: DetectMitigationActionExecution[];
  /**
   * A token that can be used to retrieve the next set of results, or null if there are no
   * additional results.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listDetectMitigationActionsExecutionsResponseSchema: Schema<ListDetectMitigationActionsExecutionsResponse> =
  s.object<ListDetectMitigationActionsExecutionsResponse>(
    {
      actionsExecutions: s.optional(s.array(s.lazy(() => detectMitigationActionExecutionSchema))),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
