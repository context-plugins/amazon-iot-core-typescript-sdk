import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  authorizerRequestUpdateAuthorizerSchema,
  type AuthorizerRequestUpdateAuthorizer,
} from "../models/authorizer-request-update-authorizer.js";
import { authorizerRequestSchema, type AuthorizerRequest } from "../models/authorizer-request.js";
import {
  authorizerTestRequestSchema,
  type AuthorizerTestRequest,
} from "../models/authorizer-test-request.js";
import {
  createAuthorizerResponseSchema,
  type CreateAuthorizerResponse,
} from "../models/create-authorizer-response.js";
import {
  deleteConflictExceptionSchema,
  type DeleteConflictException,
} from "../models/delete-conflict-exception.js";
import {
  describeAuthorizerResponseSchema,
  type DescribeAuthorizerResponse,
} from "../models/describe-authorizer-response.js";
import {
  internalFailureExceptionSchema,
  type InternalFailureException,
} from "../models/internal-failure-exception.js";
import {
  invalidRequestExceptionSchema,
  type InvalidRequestException,
} from "../models/invalid-request-exception.js";
import {
  limitExceededExceptionSchema,
  type LimitExceededException,
} from "../models/limit-exceeded-exception.js";
import {
  listAuthorizersResponseSchema,
  type ListAuthorizersResponse,
} from "../models/list-authorizers-response.js";
import {
  resourceAlreadyExistsExceptionSchema,
  type ResourceAlreadyExistsException,
} from "../models/resource-already-exists-exception.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import {
  serviceUnavailableExceptionSchema,
  type ServiceUnavailableException,
} from "../models/service-unavailable-exception.js";
import {
  statusListAuthorizersSchema,
  type StatusListAuthorizers,
} from "../models/status-list-authorizers.js";
import {
  testInvokeAuthorizerResponseSchema,
  type TestInvokeAuthorizerResponse,
} from "../models/test-invoke-authorizer-response.js";
import { unauthorizedExceptionSchema, type UnauthorizedException } from "../models/unauthorized-exception.js";
import {
  updateAuthorizerResponseSchema,
  type UpdateAuthorizerResponse,
} from "../models/update-authorizer-response.js";
import type { Servers } from "../servers.js";

export class Authorizer {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Authorizer
   *
   * @remarks
   * Creates an authorizer. Requires permission to access the CreateAuthorizer action.
   *
   * @returns Success
   *
   * @throws {@link Authorizer.CreateAuthorizerError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createAuthorizer(
    request: Authorizer.CreateAuthorizerRequest,
    options?: RequestOptions,
  ): ApiPromise<CreateAuthorizerResponse, Authorizer.CreateAuthorizerError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/authorizer/{authorizerName}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "authorizerName", value: request.authorizerName, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => authorizerRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createAuthorizerResponseSchema },
        errorFactory: Authorizer.CreateAuthorizerError,
      },
      options,
    );
  }

  /**
   * Delete Authorizer
   *
   * @remarks
   * Deletes an authorizer. Requires permission to access the DeleteAuthorizer action.
   *
   * @returns Success
   *
   * @throws {@link Authorizer.DeleteAuthorizerError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteAuthorizer(
    request: Authorizer.DeleteAuthorizerRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Authorizer.DeleteAuthorizerError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/authorizer/{authorizerName}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "authorizerName", value: request.authorizerName, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Authorizer.DeleteAuthorizerError,
      },
      options,
    );
  }

  /**
   * Describe Authorizer
   *
   * @remarks
   * Describes an authorizer. Requires permission to access the DescribeAuthorizer action.
   *
   * @returns Success
   *
   * @throws {@link Authorizer.DescribeAuthorizerError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeAuthorizer(
    request: Authorizer.DescribeAuthorizerRequest,
    options?: RequestOptions,
  ): ApiPromise<DescribeAuthorizerResponse, Authorizer.DescribeAuthorizerError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/authorizer/{authorizerName}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "authorizerName", value: request.authorizerName, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: describeAuthorizerResponseSchema },
        errorFactory: Authorizer.DescribeAuthorizerError,
      },
      options,
    );
  }

  /**
   * List Authorizers
   *
   * @remarks
   * Lists the authorizers registered in your account. Requires permission to access the
   * ListAuthorizers action.
   *
   * @returns Success
   *
   * @throws {@link Authorizer.ListAuthorizersError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listAuthorizers(
    request: Authorizer.ListAuthorizersRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListAuthorizersResponse, Authorizer.ListAuthorizersError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/authorizers"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "pageSize", value: request.pageSize, schema: s.optional(s.int()) },
          { name: "marker", value: request.marker, schema: s.optional(s.string()) },
          { name: "isAscendingOrder", value: request.isAscendingOrder, schema: s.optional(s.boolean()) },
          {
            name: "status",
            value: request.status,
            schema: s.optional(s.lazy(() => statusListAuthorizersSchema)),
          },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listAuthorizersResponseSchema },
        errorFactory: Authorizer.ListAuthorizersError,
      },
      options,
    );
  }

  /**
   * Test Invoke Authorizer
   *
   * @remarks
   * Tests a custom authorization behavior by invoking a specified custom authorizer. Use this to
   * test and debug the custom authorization behavior of devices that connect to the IoT device
   * gateway. Requires permission to access the TestInvokeAuthorizer action.
   *
   * @returns Success
   *
   * @throws {@link Authorizer.TestInvokeAuthorizerError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  testInvokeAuthorizer(
    request: Authorizer.TestInvokeAuthorizerRequest,
    options?: RequestOptions,
  ): ApiPromise<TestInvokeAuthorizerResponse, Authorizer.TestInvokeAuthorizerError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/authorizer/{authorizerName}/test"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "authorizerName", value: request.authorizerName, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => authorizerTestRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: testInvokeAuthorizerResponseSchema },
        errorFactory: Authorizer.TestInvokeAuthorizerError,
      },
      options,
    );
  }

  /**
   * Update Authorizer
   *
   * @remarks
   * Updates an authorizer. Requires permission to access the UpdateAuthorizer action.
   *
   * @returns Success
   *
   * @throws {@link Authorizer.UpdateAuthorizerError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateAuthorizer(
    request: Authorizer.UpdateAuthorizerRequest,
    options?: RequestOptions,
  ): ApiPromise<UpdateAuthorizerResponse, Authorizer.UpdateAuthorizerError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/authorizer/{authorizerName}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "authorizerName", value: request.authorizerName, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => authorizerRequestUpdateAuthorizerSchema)),
        },
      },
      {
        success: { kind: "json", schema: updateAuthorizerResponseSchema },
        errorFactory: Authorizer.UpdateAuthorizerError,
      },
      options,
    );
  }
}

export namespace Authorizer {
  export type CreateAuthorizerRequest = {
    /** The authorizer name. */
    authorizerName: string;
    body?: AuthorizerRequest;
  };

  export class CreateAuthorizerError extends ApiError {
    declare readonly payload:
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"limitExceededException", LimitExceededException>
      | Declared<"resourceAlreadyExistsException", ResourceAlreadyExistsException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateAuthorizerError> = [
      {
        on: 500,
        kind: "internalFailureException",
        decode: { kind: "json", schema: internalFailureExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidRequestException",
        decode: { kind: "json", schema: invalidRequestExceptionSchema },
      },
      {
        on: 410,
        kind: "limitExceededException",
        decode: { kind: "json", schema: limitExceededExceptionSchema },
      },
      {
        on: 409,
        kind: "resourceAlreadyExistsException",
        decode: { kind: "json", schema: resourceAlreadyExistsExceptionSchema },
      },
      {
        on: 503,
        kind: "serviceUnavailableException",
        decode: { kind: "json", schema: serviceUnavailableExceptionSchema },
      },
      {
        on: 401,
        kind: "unauthorizedException",
        decode: { kind: "json", schema: unauthorizedExceptionSchema },
      },
    ];
  }

  export type DeleteAuthorizerRequest = {
    /** The name of the authorizer to delete. */
    authorizerName: string;
  };

  export class DeleteAuthorizerError extends ApiError {
    declare readonly payload:
      | Declared<"deleteConflictException", DeleteConflictException>
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteAuthorizerError> = [
      {
        on: 409,
        kind: "deleteConflictException",
        decode: { kind: "json", schema: deleteConflictExceptionSchema },
      },
      {
        on: 500,
        kind: "internalFailureException",
        decode: { kind: "json", schema: internalFailureExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidRequestException",
        decode: { kind: "json", schema: invalidRequestExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      {
        on: 503,
        kind: "serviceUnavailableException",
        decode: { kind: "json", schema: serviceUnavailableExceptionSchema },
      },
      {
        on: 401,
        kind: "unauthorizedException",
        decode: { kind: "json", schema: unauthorizedExceptionSchema },
      },
    ];
  }

  export type DescribeAuthorizerRequest = {
    /** The name of the authorizer to describe. */
    authorizerName: string;
  };

  export class DescribeAuthorizerError extends ApiError {
    declare readonly payload:
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeAuthorizerError> = [
      {
        on: 500,
        kind: "internalFailureException",
        decode: { kind: "json", schema: internalFailureExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidRequestException",
        decode: { kind: "json", schema: invalidRequestExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      {
        on: 503,
        kind: "serviceUnavailableException",
        decode: { kind: "json", schema: serviceUnavailableExceptionSchema },
      },
      {
        on: 401,
        kind: "unauthorizedException",
        decode: { kind: "json", schema: unauthorizedExceptionSchema },
      },
    ];
  }

  export type ListAuthorizersRequest = {
    /** The maximum number of results to return at one time. */
    pageSize?: number;
    /** A marker used to get the next set of results. */
    marker?: string;
    /** Return the list of authorizers in ascending alphabetical order. */
    isAscendingOrder?: boolean;
    /** The status of the list authorizers request. */
    status?: StatusListAuthorizers;
  };

  export class ListAuthorizersError extends ApiError {
    declare readonly payload:
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListAuthorizersError> = [
      {
        on: 500,
        kind: "internalFailureException",
        decode: { kind: "json", schema: internalFailureExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidRequestException",
        decode: { kind: "json", schema: invalidRequestExceptionSchema },
      },
      {
        on: 503,
        kind: "serviceUnavailableException",
        decode: { kind: "json", schema: serviceUnavailableExceptionSchema },
      },
      {
        on: 401,
        kind: "unauthorizedException",
        decode: { kind: "json", schema: unauthorizedExceptionSchema },
      },
    ];
  }

  export type TestInvokeAuthorizerRequest = {
    /** The custom authorizer name. */
    authorizerName: string;
    body?: AuthorizerTestRequest;
  };

  export class TestInvokeAuthorizerError extends ApiError {
    declare readonly payload:
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<TestInvokeAuthorizerError> = [
      {
        on: 500,
        kind: "internalFailureException",
        decode: { kind: "json", schema: internalFailureExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidRequestException",
        decode: { kind: "json", schema: invalidRequestExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      {
        on: 503,
        kind: "serviceUnavailableException",
        decode: { kind: "json", schema: serviceUnavailableExceptionSchema },
      },
      {
        on: 401,
        kind: "unauthorizedException",
        decode: { kind: "json", schema: unauthorizedExceptionSchema },
      },
    ];
  }

  export type UpdateAuthorizerRequest = {
    /** The authorizer name. */
    authorizerName: string;
    body?: AuthorizerRequestUpdateAuthorizer;
  };

  export class UpdateAuthorizerError extends ApiError {
    declare readonly payload:
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"limitExceededException", LimitExceededException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateAuthorizerError> = [
      {
        on: 500,
        kind: "internalFailureException",
        decode: { kind: "json", schema: internalFailureExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidRequestException",
        decode: { kind: "json", schema: invalidRequestExceptionSchema },
      },
      {
        on: 410,
        kind: "limitExceededException",
        decode: { kind: "json", schema: limitExceededExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      {
        on: 503,
        kind: "serviceUnavailableException",
        decode: { kind: "json", schema: serviceUnavailableExceptionSchema },
      },
      {
        on: 401,
        kind: "unauthorizedException",
        decode: { kind: "json", schema: unauthorizedExceptionSchema },
      },
    ];
  }
}
