import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  accessDeniedExceptionSchema,
  type AccessDeniedException,
} from "../models/access-denied-exception.js";
import {
  apiIotwirelessConflictExceptionSchema,
  type ApiIotwirelessConflictException,
} from "../models/api-iotwireless-conflict-exception.js";
import {
  apiIotwirelessInternalServerExceptionSchema,
  type ApiIotwirelessInternalServerException,
} from "../models/api-iotwireless-internal-server-exception.js";
import {
  apiIotwirelessResourceNotFoundExceptionSchema,
  type ApiIotwirelessResourceNotFoundException,
} from "../models/api-iotwireless-resource-not-found-exception.js";
import {
  apiIotwirelessThrottlingExceptionSchema,
  type ApiIotwirelessThrottlingException,
} from "../models/api-iotwireless-throttling-exception.js";
import {
  apiIotwirelessValidationExceptionSchema,
  type ApiIotwirelessValidationException,
} from "../models/api-iotwireless-validation-exception.js";
import {
  createWirelessGatewayTaskDefinitionResponseSchema,
  type CreateWirelessGatewayTaskDefinitionResponse,
} from "../models/create-wireless-gateway-task-definition-response.js";
import {
  getWirelessGatewayTaskDefinitionResponseSchema,
  type GetWirelessGatewayTaskDefinitionResponse,
} from "../models/get-wireless-gateway-task-definition-response.js";
import {
  listWirelessGatewayTaskDefinitionsResponseSchema,
  type ListWirelessGatewayTaskDefinitionsResponse,
} from "../models/list-wireless-gateway-task-definitions-response.js";
import { taskDefinitionTypeSchema, type TaskDefinitionType } from "../models/task-definition-type.js";
import {
  wirelessGatewayTaskDefinitionsRequestSchema,
  type WirelessGatewayTaskDefinitionsRequest,
} from "../models/wireless-gateway-task-definitions-request.js";
import type { Servers } from "../servers.js";

export class WirelessGatewayTaskDefinitions {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Wireless Gateway Task Definition
   *
   * @remarks
   * Creates a gateway task definition.
   *
   * @returns Success
   *
   * @throws {@link WirelessGatewayTaskDefinitions.CreateWirelessGatewayTaskDefinitionError} when
   * the API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createWirelessGatewayTaskDefinition(
    request: WirelessGatewayTaskDefinitions.CreateWirelessGatewayTaskDefinitionRequest = {},
    options?: RequestOptions,
  ): ApiPromise<
    CreateWirelessGatewayTaskDefinitionResponse,
    WirelessGatewayTaskDefinitions.CreateWirelessGatewayTaskDefinitionError
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/wireless-gateway-task-definitions"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => wirelessGatewayTaskDefinitionsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createWirelessGatewayTaskDefinitionResponseSchema },
        errorFactory: WirelessGatewayTaskDefinitions.CreateWirelessGatewayTaskDefinitionError,
      },
      options,
    );
  }

  /**
   * Delete Wireless Gateway Task Definition
   *
   * @remarks
   * Deletes a wireless gateway task definition. Deleting this task definition does not affect tasks
   * that are currently in progress.
   *
   * @returns Success
   *
   * @throws {@link WirelessGatewayTaskDefinitions.DeleteWirelessGatewayTaskDefinitionError} when
   * the API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteWirelessGatewayTaskDefinition(
    request: WirelessGatewayTaskDefinitions.DeleteWirelessGatewayTaskDefinitionRequest,
    options?: RequestOptions,
  ): ApiPromise<
    Record<string, unknown>,
    WirelessGatewayTaskDefinitions.DeleteWirelessGatewayTaskDefinitionError
  > {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.secondary("/wireless-gateway-task-definitions/{Id}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "Id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: WirelessGatewayTaskDefinitions.DeleteWirelessGatewayTaskDefinitionError,
      },
      options,
    );
  }

  /**
   * Get Wireless Gateway Task Definition
   *
   * @remarks
   * Gets information about a wireless gateway task definition.
   *
   * @returns Success
   *
   * @throws {@link WirelessGatewayTaskDefinitions.GetWirelessGatewayTaskDefinitionError} when the
   * API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getWirelessGatewayTaskDefinition(
    request: WirelessGatewayTaskDefinitions.GetWirelessGatewayTaskDefinitionRequest,
    options?: RequestOptions,
  ): ApiPromise<
    GetWirelessGatewayTaskDefinitionResponse,
    WirelessGatewayTaskDefinitions.GetWirelessGatewayTaskDefinitionError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.secondary("/wireless-gateway-task-definitions/{Id}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "Id", value: request.id, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getWirelessGatewayTaskDefinitionResponseSchema },
        errorFactory: WirelessGatewayTaskDefinitions.GetWirelessGatewayTaskDefinitionError,
      },
      options,
    );
  }

  /**
   * List Wireless Gateway Task Definitions
   *
   * @remarks
   * List the wireless gateway tasks definitions registered to your AWS account.
   *
   * @returns Success
   *
   * @throws {@link WirelessGatewayTaskDefinitions.ListWirelessGatewayTaskDefinitionsError} when the
   * API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listWirelessGatewayTaskDefinitions(
    request: WirelessGatewayTaskDefinitions.ListWirelessGatewayTaskDefinitionsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<
    ListWirelessGatewayTaskDefinitionsResponse,
    WirelessGatewayTaskDefinitions.ListWirelessGatewayTaskDefinitionsError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.secondary("/wireless-gateway-task-definitions"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          {
            name: "taskDefinitionType",
            value: request.taskDefinitionType,
            schema: s.optional(s.lazy(() => taskDefinitionTypeSchema)),
          },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listWirelessGatewayTaskDefinitionsResponseSchema },
        errorFactory: WirelessGatewayTaskDefinitions.ListWirelessGatewayTaskDefinitionsError,
      },
      options,
    );
  }
}

export namespace WirelessGatewayTaskDefinitions {
  export type CreateWirelessGatewayTaskDefinitionRequest = {
    body?: WirelessGatewayTaskDefinitionsRequest;
  };

  export class CreateWirelessGatewayTaskDefinitionError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"apiIotwirelessConflictException", ApiIotwirelessConflictException>
      | Declared<"apiIotwirelessInternalServerException", ApiIotwirelessInternalServerException>
      | Declared<"apiIotwirelessResourceNotFoundException", ApiIotwirelessResourceNotFoundException>
      | Declared<"apiIotwirelessThrottlingException", ApiIotwirelessThrottlingException>
      | Declared<"apiIotwirelessValidationException", ApiIotwirelessValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateWirelessGatewayTaskDefinitionError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 409,
        kind: "apiIotwirelessConflictException",
        decode: { kind: "json", schema: apiIotwirelessConflictExceptionSchema },
      },
      {
        on: 500,
        kind: "apiIotwirelessInternalServerException",
        decode: { kind: "json", schema: apiIotwirelessInternalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "apiIotwirelessResourceNotFoundException",
        decode: { kind: "json", schema: apiIotwirelessResourceNotFoundExceptionSchema },
      },
      {
        on: 429,
        kind: "apiIotwirelessThrottlingException",
        decode: { kind: "json", schema: apiIotwirelessThrottlingExceptionSchema },
      },
      {
        on: 400,
        kind: "apiIotwirelessValidationException",
        decode: { kind: "json", schema: apiIotwirelessValidationExceptionSchema },
      },
    ];
  }

  export type DeleteWirelessGatewayTaskDefinitionRequest = {
    /** The ID of the resource to delete. */
    id: string;
  };

  export class DeleteWirelessGatewayTaskDefinitionError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"apiIotwirelessInternalServerException", ApiIotwirelessInternalServerException>
      | Declared<"apiIotwirelessResourceNotFoundException", ApiIotwirelessResourceNotFoundException>
      | Declared<"apiIotwirelessThrottlingException", ApiIotwirelessThrottlingException>
      | Declared<"apiIotwirelessValidationException", ApiIotwirelessValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteWirelessGatewayTaskDefinitionError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "apiIotwirelessInternalServerException",
        decode: { kind: "json", schema: apiIotwirelessInternalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "apiIotwirelessResourceNotFoundException",
        decode: { kind: "json", schema: apiIotwirelessResourceNotFoundExceptionSchema },
      },
      {
        on: 429,
        kind: "apiIotwirelessThrottlingException",
        decode: { kind: "json", schema: apiIotwirelessThrottlingExceptionSchema },
      },
      {
        on: 400,
        kind: "apiIotwirelessValidationException",
        decode: { kind: "json", schema: apiIotwirelessValidationExceptionSchema },
      },
    ];
  }

  export type GetWirelessGatewayTaskDefinitionRequest = {
    /** The ID of the resource to get. */
    id: string;
  };

  export class GetWirelessGatewayTaskDefinitionError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"apiIotwirelessInternalServerException", ApiIotwirelessInternalServerException>
      | Declared<"apiIotwirelessResourceNotFoundException", ApiIotwirelessResourceNotFoundException>
      | Declared<"apiIotwirelessThrottlingException", ApiIotwirelessThrottlingException>
      | Declared<"apiIotwirelessValidationException", ApiIotwirelessValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetWirelessGatewayTaskDefinitionError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "apiIotwirelessInternalServerException",
        decode: { kind: "json", schema: apiIotwirelessInternalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "apiIotwirelessResourceNotFoundException",
        decode: { kind: "json", schema: apiIotwirelessResourceNotFoundExceptionSchema },
      },
      {
        on: 429,
        kind: "apiIotwirelessThrottlingException",
        decode: { kind: "json", schema: apiIotwirelessThrottlingExceptionSchema },
      },
      {
        on: 400,
        kind: "apiIotwirelessValidationException",
        decode: { kind: "json", schema: apiIotwirelessValidationExceptionSchema },
      },
    ];
  }

  export type ListWirelessGatewayTaskDefinitionsRequest = {
    /** The maximum number of results to return in this operation. */
    maxResults?: number;
    /**
     * To retrieve the next set of results, the nextToken value from a previous response; otherwise
     * null to receive the first set of results.
     */
    nextToken?: string;
    /**
     * A filter to list only the wireless gateway task definitions that use this task definition
     * type.
     */
    taskDefinitionType?: TaskDefinitionType;
  };

  export class ListWirelessGatewayTaskDefinitionsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"apiIotwirelessInternalServerException", ApiIotwirelessInternalServerException>
      | Declared<"apiIotwirelessThrottlingException", ApiIotwirelessThrottlingException>
      | Declared<"apiIotwirelessValidationException", ApiIotwirelessValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListWirelessGatewayTaskDefinitionsError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "apiIotwirelessInternalServerException",
        decode: { kind: "json", schema: apiIotwirelessInternalServerExceptionSchema },
      },
      {
        on: 429,
        kind: "apiIotwirelessThrottlingException",
        decode: { kind: "json", schema: apiIotwirelessThrottlingExceptionSchema },
      },
      {
        on: 400,
        kind: "apiIotwirelessValidationException",
        decode: { kind: "json", schema: apiIotwirelessValidationExceptionSchema },
      },
    ];
  }
}
