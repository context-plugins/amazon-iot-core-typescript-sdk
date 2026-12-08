import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { commandSummarySchema, type CommandSummary } from "./command-summary.js";

export type ListCommandsResponse = {
  /** The list of commands. */
  commands?: CommandSummary[];
  /**
   * The token to use to get the next set of results, or null if there are no additional results.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listCommandsResponseSchema: Schema<ListCommandsResponse> = s.object<ListCommandsResponse>(
  {
    commands: s.optional(s.array(s.lazy(() => commandSummarySchema))),
    nextToken: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
