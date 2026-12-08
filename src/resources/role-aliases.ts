import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  createRoleAliasResponseSchema,
  type CreateRoleAliasResponse,
} from "../models/create-role-alias-response.js";
import {
  deleteConflictExceptionSchema,
  type DeleteConflictException,
} from "../models/delete-conflict-exception.js";
import {
  describeRoleAliasResponseSchema,
  type DescribeRoleAliasResponse,
} from "../models/describe-role-alias-response.js";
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
  listRoleAliasesResponseSchema,
  type ListRoleAliasesResponse,
} from "../models/list-role-aliases-response.js";
import {
  resourceAlreadyExistsExceptionSchema,
  type ResourceAlreadyExistsException,
} from "../models/resource-already-exists-exception.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import {
  roleAliasesRequestUpdateRoleAliasSchema,
  type RoleAliasesRequestUpdateRoleAlias,
} from "../models/role-aliases-request-update-role-alias.js";
import { roleAliasesRequestSchema, type RoleAliasesRequest } from "../models/role-aliases-request.js";
import {
  serviceUnavailableExceptionSchema,
  type ServiceUnavailableException,
} from "../models/service-unavailable-exception.js";
import { unauthorizedExceptionSchema, type UnauthorizedException } from "../models/unauthorized-exception.js";
import {
  updateRoleAliasResponseSchema,
  type UpdateRoleAliasResponse,
} from "../models/update-role-alias-response.js";
import type { Servers } from "../servers.js";

export class RoleAliases {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Role Alias
   *
   * @remarks
   * Creates a role alias. Requires permission to access the CreateRoleAlias action. The value of
   * credentialDurationSeconds must be less than or equal to the maximum session duration of the IAM
   * role that the role alias references. For more information, see Modifying a role maximum session
   * duration (Amazon Web Services API) from the Amazon Web Services Identity and Access Management
   * User Guide.
   *
   * @returns Success
   *
   * @throws {@link RoleAliases.CreateRoleAliasError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createRoleAlias(
    request: RoleAliases.CreateRoleAliasRequest,
    options?: RequestOptions,
  ): ApiPromise<CreateRoleAliasResponse, RoleAliases.CreateRoleAliasError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/role-aliases/{roleAlias}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "roleAlias", value: request.roleAlias, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => roleAliasesRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createRoleAliasResponseSchema },
        errorFactory: RoleAliases.CreateRoleAliasError,
      },
      options,
    );
  }

  /**
   * Delete Role Alias
   *
   * @remarks
   * Deletes a role alias Requires permission to access the DeleteRoleAlias action.
   *
   * @returns Success
   *
   * @throws {@link RoleAliases.DeleteRoleAliasError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteRoleAlias(
    request: RoleAliases.DeleteRoleAliasRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, RoleAliases.DeleteRoleAliasError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/role-aliases/{roleAlias}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "roleAlias", value: request.roleAlias, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: RoleAliases.DeleteRoleAliasError,
      },
      options,
    );
  }

  /**
   * Describe Role Alias
   *
   * @remarks
   * Describes a role alias. Requires permission to access the DescribeRoleAlias action.
   *
   * @returns Success
   *
   * @throws {@link RoleAliases.DescribeRoleAliasError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeRoleAlias(
    request: RoleAliases.DescribeRoleAliasRequest,
    options?: RequestOptions,
  ): ApiPromise<DescribeRoleAliasResponse, RoleAliases.DescribeRoleAliasError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/role-aliases/{roleAlias}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "roleAlias", value: request.roleAlias, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: describeRoleAliasResponseSchema },
        errorFactory: RoleAliases.DescribeRoleAliasError,
      },
      options,
    );
  }

  /**
   * List Role Aliases
   *
   * @remarks
   * Lists the role aliases registered in your account. Requires permission to access the
   * ListRoleAliases action.
   *
   * @returns Success
   *
   * @throws {@link RoleAliases.ListRoleAliasesError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listRoleAliases(
    request: RoleAliases.ListRoleAliasesRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListRoleAliasesResponse, RoleAliases.ListRoleAliasesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/role-aliases"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "pageSize", value: request.pageSize, schema: s.optional(s.int()) },
          { name: "marker", value: request.marker, schema: s.optional(s.string()) },
          { name: "isAscendingOrder", value: request.isAscendingOrder, schema: s.optional(s.boolean()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listRoleAliasesResponseSchema },
        errorFactory: RoleAliases.ListRoleAliasesError,
      },
      options,
    );
  }

  /**
   * Update Role Alias
   *
   * @remarks
   * Updates a role alias. Requires permission to access the UpdateRoleAlias action. The value of
   * credentialDurationSeconds must be less than or equal to the maximum session duration of the IAM
   * role that the role alias references. For more information, see Modifying a role maximum session
   * duration (Amazon Web Services API) from the Amazon Web Services Identity and Access Management
   * User Guide.
   *
   * @returns Success
   *
   * @throws {@link RoleAliases.UpdateRoleAliasError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateRoleAlias(
    request: RoleAliases.UpdateRoleAliasRequest,
    options?: RequestOptions,
  ): ApiPromise<UpdateRoleAliasResponse, RoleAliases.UpdateRoleAliasError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/role-aliases/{roleAlias}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "roleAlias", value: request.roleAlias, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => roleAliasesRequestUpdateRoleAliasSchema)),
        },
      },
      {
        success: { kind: "json", schema: updateRoleAliasResponseSchema },
        errorFactory: RoleAliases.UpdateRoleAliasError,
      },
      options,
    );
  }
}

export namespace RoleAliases {
  export type CreateRoleAliasRequest = {
    /**
     * The role alias that points to a role ARN. This allows you to change the role without having
     * to update the device.
     */
    roleAlias: string;
    body?: RoleAliasesRequest;
  };

  export class CreateRoleAliasError extends ApiError {
    declare readonly payload:
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"limitExceededException", LimitExceededException>
      | Declared<"resourceAlreadyExistsException", ResourceAlreadyExistsException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateRoleAliasError> = [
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

  export type DeleteRoleAliasRequest = {
    /** The role alias to delete. */
    roleAlias: string;
  };

  export class DeleteRoleAliasError extends ApiError {
    declare readonly payload:
      | Declared<"deleteConflictException", DeleteConflictException>
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteRoleAliasError> = [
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

  export type DescribeRoleAliasRequest = {
    /** The role alias to describe. */
    roleAlias: string;
  };

  export class DescribeRoleAliasError extends ApiError {
    declare readonly payload:
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeRoleAliasError> = [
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

  export type ListRoleAliasesRequest = {
    /** The maximum number of results to return at one time. */
    pageSize?: number;
    /** A marker used to get the next set of results. */
    marker?: string;
    /** Return the list of role aliases in ascending alphabetical order. */
    isAscendingOrder?: boolean;
  };

  export class ListRoleAliasesError extends ApiError {
    declare readonly payload:
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListRoleAliasesError> = [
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

  export type UpdateRoleAliasRequest = {
    /** The role alias to update. */
    roleAlias: string;
    body?: RoleAliasesRequestUpdateRoleAlias;
  };

  export class UpdateRoleAliasError extends ApiError {
    declare readonly payload:
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateRoleAliasError> = [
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
}
