import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { commandExecutionSummarySchema, type CommandExecutionSummary } from "./command-execution-summary.js";

export type ListCommandExecutionsResponse = {
  /** The list of command executions. */
  commandExecutions?: CommandExecutionSummary[];
  /**
   * The token to use to get the next set of results, or null if there are no additional results.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listCommandExecutionsResponseSchema: Schema<ListCommandExecutionsResponse> =
  s.object<ListCommandExecutionsResponse>(
    {
      commandExecutions: s.optional(s.array(s.lazy(() => commandExecutionSummarySchema))),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
