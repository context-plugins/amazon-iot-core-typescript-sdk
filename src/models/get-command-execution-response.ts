import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { commandExecutionResultSchema, type CommandExecutionResult } from "./command-execution-result.js";
import { commandParameterValueSchema, type CommandParameterValue } from "./command-parameter-value.js";
import {
  statusGetCommandExecutionResponseSchema,
  type StatusGetCommandExecutionResponse,
} from "./status-get-command-execution-response.js";
import { statusReasonSchema, type StatusReason } from "./status-reason.js";

export type GetCommandExecutionResponse = {
  /** The unique identifier of the command execution. */
  executionId?: string;
  /** The Amazon Resource Number (ARN) of the command. For example, arn:aws:iot:::command/ */
  commandArn?: string;
  /**
   * The Amazon Resource Number (ARN) of the device on which the command execution is being
   * performed.
   */
  targetArn?: string;
  /**
   * The status of the command execution. After your devices receive the command and start
   * performing the operations specified in the command, it can use the UpdateCommandExecution MQTT
   * API to update the status information.
   */
  status?: StatusGetCommandExecutionResponse;
  statusReason?: StatusReason;
  /**
   * The result value for the current state of the command execution. The status provides
   * information about the progress of the command execution. The device can use the result field to
   * share additional details about the execution such as a return value of a remote function call.
   * If you use the AWS-IoT-FleetWise namespace, then this field is not applicable in the API
   * response.
   */
  result?: Record<string, CommandExecutionResult>;
  /**
   * The list of parameters that the StartCommandExecution API used when performing the command on
   * the device.
   */
  parameters?: Record<string, CommandParameterValue>;
  /**
   * Specifies the amount of time in seconds that the device can take to finish a command execution.
   * A timer starts when the command execution is created. If the command execution status is not
   * set to another terminal state before the timer expires, it will automatically update to
   * TIMED_OUT.
   */
  executionTimeoutSeconds?: number;
  /** The timestamp, when the command execution was created. */
  createdAt?: Date;
  /** The timestamp, when the command execution was last updated. */
  lastUpdatedAt?: Date;
  /** The timestamp, when the command execution was started. */
  startedAt?: Date;
  /** The timestamp, when the command execution was completed. */
  completedAt?: Date;
  /**
   * The time to live (TTL) parameter that indicates the duration for which executions will be
   * retained in your account. The default value is six months.
   */
  timeToLive?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getCommandExecutionResponseSchema: Schema<GetCommandExecutionResponse> =
  s.object<GetCommandExecutionResponse>(
    {
      executionId: s.optional(s.string()),
      commandArn: s.optional(s.string()),
      targetArn: s.optional(s.string()),
      status: s.optional(s.lazy(() => statusGetCommandExecutionResponseSchema)),
      statusReason: s.optional(s.lazy(() => statusReasonSchema)),
      result: s.optional(
        s.record(
          s.string(),
          s.lazy(() => commandExecutionResultSchema),
        ),
      ),
      parameters: s.optional(
        s.record(
          s.string(),
          s.lazy(() => commandParameterValueSchema),
        ),
      ),
      executionTimeoutSeconds: s.optional(s.int()),
      createdAt: s.optional(s.dateTime()),
      lastUpdatedAt: s.optional(s.dateTime()),
      startedAt: s.optional(s.dateTime()),
      completedAt: s.optional(s.dateTime()),
      timeToLive: s.optional(s.dateTime()),
    },
    { additionalProperties: s.json() },
  );
