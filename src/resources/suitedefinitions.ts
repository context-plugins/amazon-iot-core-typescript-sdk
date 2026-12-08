import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  apiIotdeviceadvisorInternalServerExceptionSchema,
  type ApiIotdeviceadvisorInternalServerException,
} from "../models/api-iotdeviceadvisor-internal-server-exception.js";
import {
  apiIotdeviceadvisorResourceNotFoundExceptionSchema,
  type ApiIotdeviceadvisorResourceNotFoundException,
} from "../models/api-iotdeviceadvisor-resource-not-found-exception.js";
import {
  apiIotdeviceadvisorValidationExceptionSchema,
  type ApiIotdeviceadvisorValidationException,
} from "../models/api-iotdeviceadvisor-validation-exception.js";
import {
  createSuiteDefinitionResponseSchema,
  type CreateSuiteDefinitionResponse,
} from "../models/create-suite-definition-response.js";
import {
  getSuiteDefinitionResponseSchema,
  type GetSuiteDefinitionResponse,
} from "../models/get-suite-definition-response.js";
import {
  listSuiteDefinitionsResponseSchema,
  type ListSuiteDefinitionsResponse,
} from "../models/list-suite-definitions-response.js";
import {
  suiteDefinitionsRequestUpdateSuiteDefinitionSchema,
  type SuiteDefinitionsRequestUpdateSuiteDefinition,
} from "../models/suite-definitions-request-update-suite-definition.js";
import {
  suiteDefinitionsRequestSchema,
  type SuiteDefinitionsRequest,
} from "../models/suite-definitions-request.js";
import {
  updateSuiteDefinitionResponseSchema,
  type UpdateSuiteDefinitionResponse,
} from "../models/update-suite-definition-response.js";
import type { Servers } from "../servers.js";

export class Suitedefinitions {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Suite Definition
   *
   * @remarks
   * Creates a Device Advisor test suite. Requires permission to access the CreateSuiteDefinition
   * action.
   *
   * @returns Success
   *
   * @throws {@link Suitedefinitions.CreateSuiteDefinitionError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createSuiteDefinition(
    request: Suitedefinitions.CreateSuiteDefinitionRequest = {},
    options?: RequestOptions,
  ): ApiPromise<CreateSuiteDefinitionResponse, Suitedefinitions.CreateSuiteDefinitionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.quinary("/suiteDefinitions"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => suiteDefinitionsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createSuiteDefinitionResponseSchema },
        errorFactory: Suitedefinitions.CreateSuiteDefinitionError,
      },
      options,
    );
  }

  /**
   * Delete Suite Definition
   *
   * @remarks
   * Deletes a Device Advisor test suite. Requires permission to access the DeleteSuiteDefinition
   * action.
   *
   * @returns Success
   *
   * @throws {@link Suitedefinitions.DeleteSuiteDefinitionError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteSuiteDefinition(
    request: Suitedefinitions.DeleteSuiteDefinitionRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Suitedefinitions.DeleteSuiteDefinitionError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.quinary("/suiteDefinitions/{suiteDefinitionId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "suiteDefinitionId", value: request.suiteDefinitionId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Suitedefinitions.DeleteSuiteDefinitionError,
      },
      options,
    );
  }

  /**
   * Get Suite Definition
   *
   * @remarks
   * Gets information about a Device Advisor test suite. Requires permission to access the
   * GetSuiteDefinition action.
   *
   * @returns Success
   *
   * @throws {@link Suitedefinitions.GetSuiteDefinitionError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getSuiteDefinition(
    request: Suitedefinitions.GetSuiteDefinitionRequest,
    options?: RequestOptions,
  ): ApiPromise<GetSuiteDefinitionResponse, Suitedefinitions.GetSuiteDefinitionError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.quinary("/suiteDefinitions/{suiteDefinitionId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "suiteDefinitionId", value: request.suiteDefinitionId, schema: s.string() }],
        query: [
          {
            name: "suiteDefinitionVersion",
            value: request.suiteDefinitionVersion,
            schema: s.optional(s.string()),
          },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getSuiteDefinitionResponseSchema },
        errorFactory: Suitedefinitions.GetSuiteDefinitionError,
      },
      options,
    );
  }

  /**
   * List Suite Definitions
   *
   * @remarks
   * Lists the Device Advisor test suites you have created. Requires permission to access the
   * ListSuiteDefinitions action.
   *
   * @returns Success
   *
   * @throws {@link Suitedefinitions.ListSuiteDefinitionsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listSuiteDefinitions(
    request: Suitedefinitions.ListSuiteDefinitionsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListSuiteDefinitionsResponse, Suitedefinitions.ListSuiteDefinitionsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.quinary("/suiteDefinitions"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listSuiteDefinitionsResponseSchema },
        errorFactory: Suitedefinitions.ListSuiteDefinitionsError,
      },
      options,
    );
  }

  /**
   * Update Suite Definition
   *
   * @remarks
   * Updates a Device Advisor test suite. Requires permission to access the UpdateSuiteDefinition
   * action.
   *
   * @returns Success
   *
   * @throws {@link Suitedefinitions.UpdateSuiteDefinitionError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateSuiteDefinition(
    request: Suitedefinitions.UpdateSuiteDefinitionRequest,
    options?: RequestOptions,
  ): ApiPromise<UpdateSuiteDefinitionResponse, Suitedefinitions.UpdateSuiteDefinitionError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.quinary("/suiteDefinitions/{suiteDefinitionId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "suiteDefinitionId", value: request.suiteDefinitionId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => suiteDefinitionsRequestUpdateSuiteDefinitionSchema)),
        },
      },
      {
        success: { kind: "json", schema: updateSuiteDefinitionResponseSchema },
        errorFactory: Suitedefinitions.UpdateSuiteDefinitionError,
      },
      options,
    );
  }
}

export namespace Suitedefinitions {
  export type CreateSuiteDefinitionRequest = {
    body?: SuiteDefinitionsRequest;
  };

  export class CreateSuiteDefinitionError extends ApiError {
    declare readonly payload:
      | Declared<"apiIotdeviceadvisorInternalServerException", ApiIotdeviceadvisorInternalServerException>
      | Declared<"apiIotdeviceadvisorValidationException", ApiIotdeviceadvisorValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateSuiteDefinitionError> = [
      {
        on: 500,
        kind: "apiIotdeviceadvisorInternalServerException",
        decode: { kind: "json", schema: apiIotdeviceadvisorInternalServerExceptionSchema },
      },
      {
        on: 400,
        kind: "apiIotdeviceadvisorValidationException",
        decode: { kind: "json", schema: apiIotdeviceadvisorValidationExceptionSchema },
      },
    ];
  }

  export type DeleteSuiteDefinitionRequest = {
    /** Suite definition ID of the test suite to be deleted. */
    suiteDefinitionId: string;
  };

  export class DeleteSuiteDefinitionError extends ApiError {
    declare readonly payload:
      | Declared<"apiIotdeviceadvisorInternalServerException", ApiIotdeviceadvisorInternalServerException>
      | Declared<"apiIotdeviceadvisorValidationException", ApiIotdeviceadvisorValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteSuiteDefinitionError> = [
      {
        on: 500,
        kind: "apiIotdeviceadvisorInternalServerException",
        decode: { kind: "json", schema: apiIotdeviceadvisorInternalServerExceptionSchema },
      },
      {
        on: 400,
        kind: "apiIotdeviceadvisorValidationException",
        decode: { kind: "json", schema: apiIotdeviceadvisorValidationExceptionSchema },
      },
    ];
  }

  export type GetSuiteDefinitionRequest = {
    /** Suite definition ID of the test suite to get. */
    suiteDefinitionId: string;
    /** Suite definition version of the test suite to get. */
    suiteDefinitionVersion?: string;
  };

  export class GetSuiteDefinitionError extends ApiError {
    declare readonly payload:
      | Declared<"apiIotdeviceadvisorInternalServerException", ApiIotdeviceadvisorInternalServerException>
      | Declared<"apiIotdeviceadvisorResourceNotFoundException", ApiIotdeviceadvisorResourceNotFoundException>
      | Declared<"apiIotdeviceadvisorValidationException", ApiIotdeviceadvisorValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetSuiteDefinitionError> = [
      {
        on: 500,
        kind: "apiIotdeviceadvisorInternalServerException",
        decode: { kind: "json", schema: apiIotdeviceadvisorInternalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "apiIotdeviceadvisorResourceNotFoundException",
        decode: { kind: "json", schema: apiIotdeviceadvisorResourceNotFoundExceptionSchema },
      },
      {
        on: 400,
        kind: "apiIotdeviceadvisorValidationException",
        decode: { kind: "json", schema: apiIotdeviceadvisorValidationExceptionSchema },
      },
    ];
  }

  export type ListSuiteDefinitionsRequest = {
    /** The maximum number of results to return at once. */
    maxResults?: number;
    /** A token used to get the next set of results. */
    nextToken?: string;
  };

  export class ListSuiteDefinitionsError extends ApiError {
    declare readonly payload:
      | Declared<"apiIotdeviceadvisorInternalServerException", ApiIotdeviceadvisorInternalServerException>
      | Declared<"apiIotdeviceadvisorValidationException", ApiIotdeviceadvisorValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListSuiteDefinitionsError> = [
      {
        on: 500,
        kind: "apiIotdeviceadvisorInternalServerException",
        decode: { kind: "json", schema: apiIotdeviceadvisorInternalServerExceptionSchema },
      },
      {
        on: 400,
        kind: "apiIotdeviceadvisorValidationException",
        decode: { kind: "json", schema: apiIotdeviceadvisorValidationExceptionSchema },
      },
    ];
  }

  export type UpdateSuiteDefinitionRequest = {
    /** Suite definition ID of the test suite to be updated. */
    suiteDefinitionId: string;
    body?: SuiteDefinitionsRequestUpdateSuiteDefinition;
  };

  export class UpdateSuiteDefinitionError extends ApiError {
    declare readonly payload:
      | Declared<"apiIotdeviceadvisorInternalServerException", ApiIotdeviceadvisorInternalServerException>
      | Declared<"apiIotdeviceadvisorValidationException", ApiIotdeviceadvisorValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateSuiteDefinitionError> = [
      {
        on: 500,
        kind: "apiIotdeviceadvisorInternalServerException",
        decode: { kind: "json", schema: apiIotdeviceadvisorInternalServerExceptionSchema },
      },
      {
        on: 400,
        kind: "apiIotdeviceadvisorValidationException",
        decode: { kind: "json", schema: apiIotdeviceadvisorValidationExceptionSchema },
      },
    ];
  }
}
