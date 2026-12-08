import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  commandExecutionsRequestSchema,
  type CommandExecutionsRequest,
} from "../models/command-executions-request.js";
import { conflictExceptionSchema, type ConflictException } from "../models/conflict-exception.js";
import {
  getCommandExecutionResponseSchema,
  type GetCommandExecutionResponse,
} from "../models/get-command-execution-response.js";
import {
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
import {
  listCommandExecutionsResponseSchema,
  type ListCommandExecutionsResponse,
} from "../models/list-command-executions-response.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import type { Servers } from "../servers.js";

export class CommandExecutions {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Delete Command Execution
   *
   * @remarks
   * Delete a command execution. Only command executions that enter a terminal state can be deleted
   * from your account.
   *
   * @returns Success
   *
   * @throws {@link CommandExecutions.DeleteCommandExecutionError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteCommandExecution(
    request: CommandExecutions.DeleteCommandExecutionRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, CommandExecutions.DeleteCommandExecutionError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/command-executions/{executionId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "executionId", value: request.executionId, schema: s.string() }],
        query: [{ name: "targetArn", value: request.targetArn, schema: s.string() }],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: CommandExecutions.DeleteCommandExecutionError,
      },
      options,
    );
  }

  /**
   * Get Command Execution
   *
   * @remarks
   * Gets information about the specific command execution on a single device.
   *
   * @returns Success
   *
   * @throws {@link CommandExecutions.GetCommandExecutionError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getCommandExecution(
    request: CommandExecutions.GetCommandExecutionRequest,
    options?: RequestOptions,
  ): ApiPromise<GetCommandExecutionResponse, CommandExecutions.GetCommandExecutionError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/command-executions/{executionId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "executionId", value: request.executionId, schema: s.string() }],
        query: [
          { name: "targetArn", value: request.targetArn, schema: s.string() },
          { name: "includeResult", value: request.includeResult, schema: s.optional(s.boolean()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getCommandExecutionResponseSchema },
        errorFactory: CommandExecutions.GetCommandExecutionError,
      },
      options,
    );
  }

  /**
   * List Command Executions
   *
   * @remarks
   * List all command executions. You must provide only the startedTimeFilter or the
   * completedTimeFilter information. If you provide both time filters, the API will generate an
   * error. You can use this information to retrieve a list of command executions within a specific
   * timeframe. You must provide only the commandArn or the thingArn information depending on
   * whether you want to list executions for a specific command or an IoT thing. If you provide both
   * fields, the API will generate an error. For more information about considerations for using
   * this API, see List command executions in your account (CLI).
   *
   * @returns Success
   *
   * @throws {@link CommandExecutions.ListCommandExecutionsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listCommandExecutions(
    request: CommandExecutions.ListCommandExecutionsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListCommandExecutionsResponse, CommandExecutions.ListCommandExecutionsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/command-executions"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
        ],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => commandExecutionsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: listCommandExecutionsResponseSchema },
        errorFactory: CommandExecutions.ListCommandExecutionsError,
      },
      options,
    );
  }
}

export namespace CommandExecutions {
  export type DeleteCommandExecutionRequest = {
    /** The unique identifier of the command execution that you want to delete from your account. */
    executionId: string;
    /**
     * The Amazon Resource Number (ARN) of the target device for which you want to delete command
     * executions.
     */
    targetArn: string;
  };

  export class DeleteCommandExecutionError extends ApiError {
    declare readonly payload:
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteCommandExecutionError> = [
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      { on: 400, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type GetCommandExecutionRequest = {
    /**
     * The unique identifier for the command execution. This information is returned as a response
     * of the StartCommandExecution API request.
     */
    executionId: string;
    /**
     * The Amazon Resource Number (ARN) of the device on which the command execution is being
     * performed.
     */
    targetArn: string;
    /**
     * Can be used to specify whether to include the result of the command execution in the
     * GetCommandExecution API response. Your device can use this field to provide additional
     * information about the command execution. You only need to specify this field when using the
     * AWS-IoT namespace.
     */
    includeResult?: boolean;
  };

  export class GetCommandExecutionError extends ApiError {
    declare readonly payload:
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetCommandExecutionError> = [
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 400, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type ListCommandExecutionsRequest = {
    /** The maximum number of results to return in this operation. */
    maxResults?: number;
    /**
     * To retrieve the next set of results, the nextToken value from a previous response; otherwise
     * null to receive the first set of results.
     */
    nextToken?: string;
    body?: CommandExecutionsRequest;
  };

  export class ListCommandExecutionsError extends ApiError {
    declare readonly payload:
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListCommandExecutionsError> = [
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 400, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }
}
