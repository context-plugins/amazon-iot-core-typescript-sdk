import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import { createPolicyResponseSchema, type CreatePolicyResponse } from "../models/create-policy-response.js";
import {
  createPolicyVersionResponseSchema,
  type CreatePolicyVersionResponse,
} from "../models/create-policy-version-response.js";
import {
  deleteConflictExceptionSchema,
  type DeleteConflictException,
} from "../models/delete-conflict-exception.js";
import { getPolicyResponseSchema, type GetPolicyResponse } from "../models/get-policy-response.js";
import {
  getPolicyVersionResponseSchema,
  type GetPolicyVersionResponse,
} from "../models/get-policy-version-response.js";
import {
  internalFailureExceptionSchema,
  type InternalFailureException,
} from "../models/internal-failure-exception.js";
import {
  invalidRequestExceptionSchema,
  type InvalidRequestException,
} from "../models/invalid-request-exception.js";
import { listPoliciesResponseSchema, type ListPoliciesResponse } from "../models/list-policies-response.js";
import {
  listPolicyVersionsResponseSchema,
  type ListPolicyVersionsResponse,
} from "../models/list-policy-versions-response.js";
import { policiesRequestSchema, type PoliciesRequest } from "../models/policies-request.js";
import {
  policiesVersionRequestSchema,
  type PoliciesVersionRequest,
} from "../models/policies-version-request.js";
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
import { unauthorizedExceptionSchema, type UnauthorizedException } from "../models/unauthorized-exception.js";
import {
  versionsLimitExceededExceptionSchema,
  type VersionsLimitExceededException,
} from "../models/versions-limit-exceeded-exception.js";
import type { Servers } from "../servers.js";

export class Policies {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Policy
   *
   * @remarks
   * Creates an IoT policy. The created policy is the default version for the policy. This operation
   * creates a policy version with a version identifier of 1 and sets 1 as the policy's default
   * version. Requires permission to access the CreatePolicy action.
   *
   * @returns Success
   *
   * @throws {@link Policies.CreatePolicyError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createPolicy(
    request: Policies.CreatePolicyRequest,
    options?: RequestOptions,
  ): ApiPromise<CreatePolicyResponse, Policies.CreatePolicyError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/policies/{policyName}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "policyName", value: request.policyName, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: s.optional(s.lazy(() => policiesRequestSchema)) },
      },
      {
        success: { kind: "json", schema: createPolicyResponseSchema },
        errorFactory: Policies.CreatePolicyError,
      },
      options,
    );
  }

  /**
   * Create Policy Version
   *
   * @remarks
   * Creates a new version of the specified IoT policy. To update a policy, create a new policy
   * version. A managed policy can have up to five versions. If the policy has five versions, you
   * must use DeletePolicyVersion to delete an existing version before you create a new one.
   * Optionally, you can set the new version as the policy's default version. The default version is
   * the operative version (that is, the version that is in effect for the certificates to which the
   * policy is attached). Requires permission to access the CreatePolicyVersion action.
   *
   * @returns Success
   *
   * @throws {@link Policies.CreatePolicyVersionError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createPolicyVersion(
    request: Policies.CreatePolicyVersionRequest,
    options?: RequestOptions,
  ): ApiPromise<CreatePolicyVersionResponse, Policies.CreatePolicyVersionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/policies/{policyName}/version"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "policyName", value: request.policyName, schema: s.string() }],
        query: [{ name: "setAsDefault", value: request.setAsDefault, schema: s.optional(s.boolean()) }],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => policiesVersionRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createPolicyVersionResponseSchema },
        errorFactory: Policies.CreatePolicyVersionError,
      },
      options,
    );
  }

  /**
   * Delete Policy
   *
   * @remarks
   * Deletes the specified policy. A policy cannot be deleted if it has non-default versions or it
   * is attached to any certificate. To delete a policy, use the DeletePolicyVersion action to
   * delete all non-default versions of the policy; use the DetachPolicy action to detach the policy
   * from any certificate; and then use the DeletePolicy action to delete the policy. When a policy
   * is deleted using DeletePolicy, its default version is deleted with it. Because of the
   * distributed nature of Amazon Web Services, it can take up to five minutes after a policy is
   * detached before it's ready to be deleted. Requires permission to access the DeletePolicy
   * action.
   *
   * @returns Success
   *
   * @throws {@link Policies.DeletePolicyError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deletePolicy(
    request: Policies.DeletePolicyRequest,
    options?: RequestOptions,
  ): ApiPromise<string, Policies.DeletePolicyError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/policies/{policyName}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "policyName", value: request.policyName, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: Policies.DeletePolicyError,
      },
      options,
    );
  }

  /**
   * Delete Policy Version
   *
   * @remarks
   * Deletes the specified version of the specified policy. You cannot delete the default version of
   * a policy using this action. To delete the default version of a policy, use DeletePolicy. To
   * find out which version of a policy is marked as the default version, use ListPolicyVersions.
   * Requires permission to access the DeletePolicyVersion action.
   *
   * @returns Success
   *
   * @throws {@link Policies.DeletePolicyVersionError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deletePolicyVersion(
    request: Policies.DeletePolicyVersionRequest,
    options?: RequestOptions,
  ): ApiPromise<string, Policies.DeletePolicyVersionError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/policies/{policyName}/version/{policyVersionId}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "policyName", value: request.policyName, schema: s.string() },
          { name: "policyVersionId", value: request.policyVersionId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: Policies.DeletePolicyVersionError,
      },
      options,
    );
  }

  /**
   * Get Policy
   *
   * @remarks
   * Gets information about the specified policy with the policy document of the default version.
   * Requires permission to access the GetPolicy action.
   *
   * @returns Success
   *
   * @throws {@link Policies.GetPolicyError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getPolicy(
    request: Policies.GetPolicyRequest,
    options?: RequestOptions,
  ): ApiPromise<GetPolicyResponse, Policies.GetPolicyError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/policies/{policyName}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "policyName", value: request.policyName, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getPolicyResponseSchema },
        errorFactory: Policies.GetPolicyError,
      },
      options,
    );
  }

  /**
   * Get Policy Version
   *
   * @remarks
   * Gets information about the specified policy version. Requires permission to access the
   * GetPolicyVersion action.
   *
   * @returns Success
   *
   * @throws {@link Policies.GetPolicyVersionError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getPolicyVersion(
    request: Policies.GetPolicyVersionRequest,
    options?: RequestOptions,
  ): ApiPromise<GetPolicyVersionResponse, Policies.GetPolicyVersionError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/policies/{policyName}/version/{policyVersionId}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "policyName", value: request.policyName, schema: s.string() },
          { name: "policyVersionId", value: request.policyVersionId, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getPolicyVersionResponseSchema },
        errorFactory: Policies.GetPolicyVersionError,
      },
      options,
    );
  }

  /**
   * List Policies
   *
   * @remarks
   * Lists your policies. Requires permission to access the ListPolicies action.
   *
   * @returns Success
   *
   * @throws {@link Policies.ListPoliciesError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listPolicies(
    request: Policies.ListPoliciesRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListPoliciesResponse, Policies.ListPoliciesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/policies"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "marker", value: request.marker, schema: s.optional(s.string()) },
          { name: "pageSize", value: request.pageSize, schema: s.optional(s.int()) },
          { name: "isAscendingOrder", value: request.isAscendingOrder, schema: s.optional(s.boolean()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listPoliciesResponseSchema },
        errorFactory: Policies.ListPoliciesError,
      },
      options,
    );
  }

  /**
   * List Policy Versions
   *
   * @remarks
   * Lists the versions of the specified policy and identifies the default version. Requires
   * permission to access the ListPolicyVersions action.
   *
   * @returns Success
   *
   * @throws {@link Policies.ListPolicyVersionsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listPolicyVersions(
    request: Policies.ListPolicyVersionsRequest,
    options?: RequestOptions,
  ): ApiPromise<ListPolicyVersionsResponse, Policies.ListPolicyVersionsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/policies/{policyName}/version"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "policyName", value: request.policyName, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listPolicyVersionsResponseSchema },
        errorFactory: Policies.ListPolicyVersionsError,
      },
      options,
    );
  }

  /**
   * Set Default Policy Version
   *
   * @remarks
   * Sets the specified version of the specified policy as the policy's default (operative) version.
   * This action affects all certificates to which the policy is attached. To list the principals
   * the policy is attached to, use the ListPrincipalPolicies action. Requires permission to access
   * the SetDefaultPolicyVersion action.
   *
   * @returns Success
   *
   * @throws {@link Policies.SetDefaultPolicyVersionError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  setDefaultPolicyVersion(
    request: Policies.SetDefaultPolicyVersionRequest,
    options?: RequestOptions,
  ): ApiPromise<string, Policies.SetDefaultPolicyVersionError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default("/policies/{policyName}/version/{policyVersionId}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "policyName", value: request.policyName, schema: s.string() },
          { name: "policyVersionId", value: request.policyVersionId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: Policies.SetDefaultPolicyVersionError,
      },
      options,
    );
  }
}

export namespace Policies {
  export type CreatePolicyRequest = {
    /** The policy name. */
    policyName: string;
    body?: PoliciesRequest;
  };

  export class CreatePolicyError extends ApiError {
    declare readonly payload:
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceAlreadyExistsException", ResourceAlreadyExistsException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreatePolicyError> = [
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

  export type CreatePolicyVersionRequest = {
    /** The policy name. */
    policyName: string;
    /**
     * Specifies whether the policy version is set as the default. When this parameter is true, the
     * new policy version becomes the operative version (that is, the version that is in effect for
     * the certificates to which the policy is attached).
     */
    setAsDefault?: boolean;
    body?: PoliciesVersionRequest;
  };

  export class CreatePolicyVersionError extends ApiError {
    declare readonly payload:
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Declared<"versionsLimitExceededException", VersionsLimitExceededException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreatePolicyVersionError> = [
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
      {
        on: 409,
        kind: "versionsLimitExceededException",
        decode: { kind: "json", schema: versionsLimitExceededExceptionSchema },
      },
    ];
  }

  export type DeletePolicyRequest = {
    /** The name of the policy to delete. */
    policyName: string;
  };

  export class DeletePolicyError extends ApiError {
    declare readonly payload:
      | Declared<"deleteConflictException", DeleteConflictException>
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeletePolicyError> = [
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

  export type DeletePolicyVersionRequest = {
    /** The name of the policy. */
    policyName: string;
    /** The policy version ID. */
    policyVersionId: string;
  };

  export class DeletePolicyVersionError extends ApiError {
    declare readonly payload:
      | Declared<"deleteConflictException", DeleteConflictException>
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeletePolicyVersionError> = [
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

  export type GetPolicyRequest = {
    /** The name of the policy. */
    policyName: string;
  };

  export class GetPolicyError extends ApiError {
    declare readonly payload:
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetPolicyError> = [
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

  export type GetPolicyVersionRequest = {
    /** The name of the policy. */
    policyName: string;
    /** The policy version ID. */
    policyVersionId: string;
  };

  export class GetPolicyVersionError extends ApiError {
    declare readonly payload:
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetPolicyVersionError> = [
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

  export type ListPoliciesRequest = {
    /** The marker for the next set of results. */
    marker?: string;
    /** The result page size. */
    pageSize?: number;
    /**
     * Specifies the order for results. If true, the results are returned in ascending creation
     * order.
     */
    isAscendingOrder?: boolean;
  };

  export class ListPoliciesError extends ApiError {
    declare readonly payload:
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListPoliciesError> = [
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

  export type ListPolicyVersionsRequest = {
    /** The policy name. */
    policyName: string;
  };

  export class ListPolicyVersionsError extends ApiError {
    declare readonly payload:
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListPolicyVersionsError> = [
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

  export type SetDefaultPolicyVersionRequest = {
    /** The policy name. */
    policyName: string;
    /** The policy version ID. */
    policyVersionId: string;
  };

  export class SetDefaultPolicyVersionError extends ApiError {
    declare readonly payload:
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<SetDefaultPolicyVersionError> = [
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
