import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  commandsRequestUpdateCommandSchema,
  type CommandsRequestUpdateCommand,
} from "../models/commands-request-update-command.js";
import { commandsRequestSchema, type CommandsRequest } from "../models/commands-request.js";
import { conflictExceptionSchema, type ConflictException } from "../models/conflict-exception.js";
import {
  createCommandResponseSchema,
  type CreateCommandResponse,
} from "../models/create-command-response.js";
import {
  deleteCommandResponseSchema,
  type DeleteCommandResponse,
} from "../models/delete-command-response.js";
import { getCommandResponseSchema, type GetCommandResponse } from "../models/get-command-response.js";
import {
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
import { listCommandsResponseSchema, type ListCommandsResponse } from "../models/list-commands-response.js";
import {
  namespaceListCommandsSchema,
  type NamespaceListCommands,
} from "../models/namespace-list-commands.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import {
  serviceQuotaExceededExceptionSchema,
  type ServiceQuotaExceededException,
} from "../models/service-quota-exceeded-exception.js";
import {
  sortOrderAwsIoTCommandsApiSchema,
  type SortOrderAwsIoTCommandsApi,
} from "../models/sort-order-aws-io-tcommands-api.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import {
  updateCommandResponseSchema,
  type UpdateCommandResponse,
} from "../models/update-command-response.js";
import type { Servers } from "../servers.js";

export class Commands {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Command
   *
   * @remarks
   * Creates a command. A command contains reusable configurations that can be applied before they
   * are sent to the devices.
   *
   * @returns Success
   *
   * @throws {@link Commands.CreateCommandError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createCommand(
    request: Commands.CreateCommandRequest,
    options?: RequestOptions,
  ): ApiPromise<CreateCommandResponse, Commands.CreateCommandError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/commands/{commandId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "commandId", value: request.commandId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: s.optional(s.lazy(() => commandsRequestSchema)) },
      },
      {
        success: { kind: "json", schema: createCommandResponseSchema },
        errorFactory: Commands.CreateCommandError,
      },
      options,
    );
  }

  /**
   * Delete Command
   *
   * @remarks
   * Delete a command resource.
   *
   * @returns Success
   *
   * @throws {@link Commands.DeleteCommandError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteCommand(
    request: Commands.DeleteCommandRequest,
    options?: RequestOptions,
  ): ApiPromise<DeleteCommandResponse, Commands.DeleteCommandError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/commands/{commandId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "commandId", value: request.commandId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: deleteCommandResponseSchema },
        errorFactory: Commands.DeleteCommandError,
      },
      options,
    );
  }

  /**
   * Get Command
   *
   * @remarks
   * Gets information about the specified command.
   *
   * @returns Success
   *
   * @throws {@link Commands.GetCommandError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getCommand(
    request: Commands.GetCommandRequest,
    options?: RequestOptions,
  ): ApiPromise<GetCommandResponse, Commands.GetCommandError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/commands/{commandId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "commandId", value: request.commandId, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getCommandResponseSchema },
        errorFactory: Commands.GetCommandError,
      },
      options,
    );
  }

  /**
   * List Commands
   *
   * @remarks
   * List all commands in your account.
   *
   * @returns Success
   *
   * @throws {@link Commands.ListCommandsError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listCommands(
    request: Commands.ListCommandsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListCommandsResponse, Commands.ListCommandsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/commands"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          {
            name: "namespace",
            value: request.namespace,
            schema: s.optional(s.lazy(() => namespaceListCommandsSchema)),
          },
          {
            name: "commandParameterName",
            value: request.commandParameterName,
            schema: s.optional(s.string()),
          },
          {
            name: "sortOrder",
            value: request.sortOrder,
            schema: s.optional(s.lazy(() => sortOrderAwsIoTCommandsApiSchema)),
          },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listCommandsResponseSchema },
        errorFactory: Commands.ListCommandsError,
      },
      options,
    );
  }

  /**
   * Update Command
   *
   * @remarks
   * Update information about a command or mark a command for deprecation.
   *
   * @returns Success
   *
   * @throws {@link Commands.UpdateCommandError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateCommand(
    request: Commands.UpdateCommandRequest,
    options?: RequestOptions,
  ): ApiPromise<UpdateCommandResponse, Commands.UpdateCommandError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default("/commands/{commandId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "commandId", value: request.commandId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => commandsRequestUpdateCommandSchema)),
        },
      },
      {
        success: { kind: "json", schema: updateCommandResponseSchema },
        errorFactory: Commands.UpdateCommandError,
      },
      options,
    );
  }
}

export namespace Commands {
  export type CreateCommandRequest = {
    /**
     * A unique identifier for the command. We recommend using UUID. Alpha-numeric characters,
     * hyphens, and underscores are valid for use here.
     */
    commandId: string;
    body?: CommandsRequest;
  };

  export class CreateCommandError extends ApiError {
    declare readonly payload:
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateCommandError> = [
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 402,
        kind: "serviceQuotaExceededException",
        decode: { kind: "json", schema: serviceQuotaExceededExceptionSchema },
      },
      { on: 400, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type DeleteCommandRequest = {
    /** The unique identifier of the command to be deleted. */
    commandId: string;
  };

  export class DeleteCommandError extends ApiError {
    declare readonly payload:
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteCommandError> = [
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      { on: 400, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type GetCommandRequest = {
    /** The unique identifier of the command for which you want to retrieve information. */
    commandId: string;
  };

  export class GetCommandError extends ApiError {
    declare readonly payload:
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetCommandError> = [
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

  export type ListCommandsRequest = {
    /**
     * The maximum number of results to return in this operation. By default, the API returns up to
     * a maximum of 25 results. You can override this default value to return up to a maximum of 100
     * results for this operation.
     */
    maxResults?: number;
    /**
     * To retrieve the next set of results, the nextToken value from a previous response; otherwise
     * null to receive the first set of results.
     */
    nextToken?: string;
    /**
     * The namespace of the command. By default, the API returns all commands that have been created
     * for both AWS-IoT and AWS-IoT-FleetWise namespaces. You can override this default value if you
     * want to return all commands that have been created only for a specific namespace.
     */
    namespace?: NamespaceListCommands;
    /**
     * A filter that can be used to display the list of commands that have a specific command
     * parameter name.
     */
    commandParameterName?: string;
    /**
     * Specify whether to list the commands that you have created in the ascending or descending
     * order. By default, the API returns all commands in the descending order based on the time
     * that they were created.
     */
    sortOrder?: SortOrderAwsIoTCommandsApi;
  };

  export class ListCommandsError extends ApiError {
    declare readonly payload:
      | Declared<"internalServerException", InternalServerException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListCommandsError> = [
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      { on: 400, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type UpdateCommandRequest = {
    /** The unique identifier of the command to be updated. */
    commandId: string;
    body?: CommandsRequestUpdateCommand;
  };

  export class UpdateCommandError extends ApiError {
    declare readonly payload:
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateCommandError> = [
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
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
