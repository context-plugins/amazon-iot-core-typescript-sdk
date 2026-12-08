import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusAwsIoTCommandExecutionsApiSchema,
  type StatusAwsIoTCommandExecutionsApi,
} from "./status-aws-io-tcommand-executions-api.js";

export type CommandExecutionSummary = {
  /** The Amazon Resource Name (ARN) of the command execution. */
  commandArn?: string;
  /** The unique identifier of the command execution. */
  executionId?: string;
  /**
   * The Amazon Resource Name (ARN) of the target device for which the command is being executed.
   */
  targetArn?: string;
  /** The status of the command executions. */
  status?: StatusAwsIoTCommandExecutionsApi;
  /** The date and time at which the command execution was created for the target device. */
  createdAt?: Date;
  /** The date and time at which the command started executing on the target device. */
  startedAt?: Date;
  /** The date and time at which the command completed executing on the target device. */
  completedAt?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const commandExecutionSummarySchema: Schema<CommandExecutionSummary> =
  s.object<CommandExecutionSummary>(
    {
      commandArn: s.optional(s.string()),
      executionId: s.optional(s.string()),
      targetArn: s.optional(s.string()),
      status: s.optional(s.lazy(() => statusAwsIoTCommandExecutionsApiSchema)),
      createdAt: s.optional(s.dateTime()),
      startedAt: s.optional(s.dateTime()),
      completedAt: s.optional(s.dateTime()),
    },
    { additionalProperties: s.json() },
  );
