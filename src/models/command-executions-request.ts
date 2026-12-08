import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { namespaceSchema, type Namespace } from "./namespace.js";
import { sortOrderSchema, type SortOrder } from "./sort-order.js";
import {
  statusCommandExecutionsRequestSchema,
  type StatusCommandExecutionsRequest,
} from "./status-command-executions-request.js";
import { timeFilterSchema, type TimeFilter } from "./time-filter.js";

export type CommandExecutionsRequest = {
  /** The namespace of the command. */
  namespace?: Namespace;
  /**
   * List all command executions for the device that have a particular status. For example, you can
   * filter the list to display only command executions that have failed or timed out.
   */
  status?: StatusCommandExecutionsRequest;
  /**
   * Specify whether to list the command executions that were created in the ascending or descending
   * order. By default, the API returns all commands in the descending order based on the start time
   * or completion time of the executions, that are determined by the startTimeFilter and
   * completeTimeFilter parameters.
   */
  sortOrder?: SortOrder;
  startedTimeFilter?: TimeFilter;
  completedTimeFilter?: TimeFilter;
  /**
   * The Amazon Resource Number (ARN) of the target device. You can use this information to list all
   * command executions for a particular device.
   */
  targetArn?: string;
  /**
   * The Amazon Resource Number (ARN) of the command. You can use this information to list all
   * command executions for a particular command.
   */
  commandArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const commandExecutionsRequestSchema: Schema<CommandExecutionsRequest> =
  s.object<CommandExecutionsRequest>(
    {
      namespace: s.optional(s.lazy(() => namespaceSchema)),
      status: s.optional(s.lazy(() => statusCommandExecutionsRequestSchema)),
      sortOrder: s.optional(s.lazy(() => sortOrderSchema)),
      startedTimeFilter: s.optional(s.lazy(() => timeFilterSchema)),
      completedTimeFilter: s.optional(s.lazy(() => timeFilterSchema)),
      targetArn: s.optional(s.string()),
      commandArn: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
