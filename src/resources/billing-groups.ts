import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  billingGroupsAddThingToBillingGroupRequestSchema,
  type BillingGroupsAddThingToBillingGroupRequest,
} from "../models/billing-groups-add-thing-to-billing-group-request.js";
import {
  billingGroupsRemoveThingFromBillingGroupRequestSchema,
  type BillingGroupsRemoveThingFromBillingGroupRequest,
} from "../models/billing-groups-remove-thing-from-billing-group-request.js";
import {
  billingGroupsRequestUpdateBillingGroupSchema,
  type BillingGroupsRequestUpdateBillingGroup,
} from "../models/billing-groups-request-update-billing-group.js";
import { billingGroupsRequestSchema, type BillingGroupsRequest } from "../models/billing-groups-request.js";
import {
  createBillingGroupResponseSchema,
  type CreateBillingGroupResponse,
} from "../models/create-billing-group-response.js";
import {
  describeBillingGroupResponseSchema,
  type DescribeBillingGroupResponse,
} from "../models/describe-billing-group-response.js";
import {
  internalFailureExceptionSchema,
  type InternalFailureException,
} from "../models/internal-failure-exception.js";
import {
  invalidRequestExceptionSchema,
  type InvalidRequestException,
} from "../models/invalid-request-exception.js";
import {
  listBillingGroupsResponseSchema,
  type ListBillingGroupsResponse,
} from "../models/list-billing-groups-response.js";
import {
  listThingsInBillingGroupResponseSchema,
  type ListThingsInBillingGroupResponse,
} from "../models/list-things-in-billing-group-response.js";
import {
  resourceAlreadyExistsExceptionSchema,
  type ResourceAlreadyExistsException,
} from "../models/resource-already-exists-exception.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import {
  updateBillingGroupResponseSchema,
  type UpdateBillingGroupResponse,
} from "../models/update-billing-group-response.js";
import {
  versionConflictExceptionSchema,
  type VersionConflictException,
} from "../models/version-conflict-exception.js";
import type { Servers } from "../servers.js";

export class BillingGroups {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Add Thing To Billing Group
   *
   * @remarks
   * Adds a thing to a billing group. Requires permission to access the AddThingToBillingGroup
   * action.
   *
   * @returns Success
   *
   * @throws {@link BillingGroups.AddThingToBillingGroupError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  addThingToBillingGroup(
    request: BillingGroups.AddThingToBillingGroupRequest = {},
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, BillingGroups.AddThingToBillingGroupError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/billing-groups/addThingToBillingGroup"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => billingGroupsAddThingToBillingGroupRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: BillingGroups.AddThingToBillingGroupError,
      },
      options,
    );
  }

  /**
   * Create Billing Group
   *
   * @remarks
   * Creates a billing group. If this call is made multiple times using the same billing group name
   * and configuration, the call will succeed. If this call is made with the same billing group name
   * but different configuration a ResourceAlreadyExistsException is thrown. Requires permission to
   * access the CreateBillingGroup action.
   *
   * @returns Success
   *
   * @throws {@link BillingGroups.CreateBillingGroupError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createBillingGroup(
    request: BillingGroups.CreateBillingGroupRequest,
    options?: RequestOptions,
  ): ApiPromise<CreateBillingGroupResponse, BillingGroups.CreateBillingGroupError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/billing-groups/{billingGroupName}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "billingGroupName", value: request.billingGroupName, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => billingGroupsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createBillingGroupResponseSchema },
        errorFactory: BillingGroups.CreateBillingGroupError,
      },
      options,
    );
  }

  /**
   * Delete Billing Group
   *
   * @remarks
   * Deletes the billing group. Requires permission to access the DeleteBillingGroup action.
   *
   * @returns Success
   *
   * @throws {@link BillingGroups.DeleteBillingGroupError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteBillingGroup(
    request: BillingGroups.DeleteBillingGroupRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, BillingGroups.DeleteBillingGroupError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/billing-groups/{billingGroupName}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "billingGroupName", value: request.billingGroupName, schema: s.string() }],
        query: [{ name: "expectedVersion", value: request.expectedVersion, schema: s.optional(s.int()) }],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: BillingGroups.DeleteBillingGroupError,
      },
      options,
    );
  }

  /**
   * Describe Billing Group
   *
   * @remarks
   * Returns information about a billing group. Requires permission to access the
   * DescribeBillingGroup action.
   *
   * @returns Success
   *
   * @throws {@link BillingGroups.DescribeBillingGroupError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeBillingGroup(
    request: BillingGroups.DescribeBillingGroupRequest,
    options?: RequestOptions,
  ): ApiPromise<DescribeBillingGroupResponse, BillingGroups.DescribeBillingGroupError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/billing-groups/{billingGroupName}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "billingGroupName", value: request.billingGroupName, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: describeBillingGroupResponseSchema },
        errorFactory: BillingGroups.DescribeBillingGroupError,
      },
      options,
    );
  }

  /**
   * List Billing Groups
   *
   * @remarks
   * Lists the billing groups you have created. Requires permission to access the ListBillingGroups
   * action.
   *
   * @returns Success
   *
   * @throws {@link BillingGroups.ListBillingGroupsError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listBillingGroups(
    request: BillingGroups.ListBillingGroupsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListBillingGroupsResponse, BillingGroups.ListBillingGroupsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/billing-groups"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "namePrefixFilter", value: request.namePrefixFilter, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listBillingGroupsResponseSchema },
        errorFactory: BillingGroups.ListBillingGroupsError,
      },
      options,
    );
  }

  /**
   * List Things In Billing Group
   *
   * @remarks
   * Lists the things you have added to the given billing group. Requires permission to access the
   * ListThingsInBillingGroup action.
   *
   * @returns Success
   *
   * @throws {@link BillingGroups.ListThingsInBillingGroupError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listThingsInBillingGroup(
    request: BillingGroups.ListThingsInBillingGroupRequest,
    options?: RequestOptions,
  ): ApiPromise<ListThingsInBillingGroupResponse, BillingGroups.ListThingsInBillingGroupError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/billing-groups/{billingGroupName}/things"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "billingGroupName", value: request.billingGroupName, schema: s.string() }],
        query: [
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listThingsInBillingGroupResponseSchema },
        errorFactory: BillingGroups.ListThingsInBillingGroupError,
      },
      options,
    );
  }

  /**
   * Remove Thing From Billing Group
   *
   * @remarks
   * Removes the given thing from the billing group. Requires permission to access the
   * RemoveThingFromBillingGroup action. This call is asynchronous. It might take several seconds
   * for the detachment to propagate.
   *
   * @returns Success
   *
   * @throws {@link BillingGroups.RemoveThingFromBillingGroupError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  removeThingFromBillingGroup(
    request: BillingGroups.RemoveThingFromBillingGroupRequest = {},
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, BillingGroups.RemoveThingFromBillingGroupError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/billing-groups/removeThingFromBillingGroup"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => billingGroupsRemoveThingFromBillingGroupRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: BillingGroups.RemoveThingFromBillingGroupError,
      },
      options,
    );
  }

  /**
   * Update Billing Group
   *
   * @remarks
   * Updates information about the billing group. Requires permission to access the
   * UpdateBillingGroup action.
   *
   * @returns Success
   *
   * @throws {@link BillingGroups.UpdateBillingGroupError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateBillingGroup(
    request: BillingGroups.UpdateBillingGroupRequest,
    options?: RequestOptions,
  ): ApiPromise<UpdateBillingGroupResponse, BillingGroups.UpdateBillingGroupError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default("/billing-groups/{billingGroupName}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "billingGroupName", value: request.billingGroupName, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => billingGroupsRequestUpdateBillingGroupSchema)),
        },
      },
      {
        success: { kind: "json", schema: updateBillingGroupResponseSchema },
        errorFactory: BillingGroups.UpdateBillingGroupError,
      },
      options,
    );
  }
}

export namespace BillingGroups {
  export type AddThingToBillingGroupRequest = {
    body?: BillingGroupsAddThingToBillingGroupRequest;
  };

  export class AddThingToBillingGroupError extends ApiError {
    declare readonly payload:
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Undeclared;

    static readonly errors: ErrorDecoders<AddThingToBillingGroupError> = [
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
    ];
  }

  export type CreateBillingGroupRequest = {
    /** The name you wish to give to the billing group. */
    billingGroupName: string;
    body?: BillingGroupsRequest;
  };

  export class CreateBillingGroupError extends ApiError {
    declare readonly payload:
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceAlreadyExistsException", ResourceAlreadyExistsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateBillingGroupError> = [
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
    ];
  }

  export type DeleteBillingGroupRequest = {
    /** The name of the billing group. */
    billingGroupName: string;
    /**
     * The expected version of the billing group. If the version of the billing group does not match
     * the expected version specified in the request, the DeleteBillingGroup request is rejected
     * with a VersionConflictException.
     */
    expectedVersion?: number;
  };

  export class DeleteBillingGroupError extends ApiError {
    declare readonly payload:
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"versionConflictException", VersionConflictException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteBillingGroupError> = [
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
        kind: "versionConflictException",
        decode: { kind: "json", schema: versionConflictExceptionSchema },
      },
    ];
  }

  export type DescribeBillingGroupRequest = {
    /** The name of the billing group. */
    billingGroupName: string;
  };

  export class DescribeBillingGroupError extends ApiError {
    declare readonly payload:
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeBillingGroupError> = [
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
    ];
  }

  export type ListBillingGroupsRequest = {
    /**
     * To retrieve the next set of results, the nextToken value from a previous response; otherwise
     * null to receive the first set of results.
     */
    nextToken?: string;
    /** The maximum number of results to return per request. */
    maxResults?: number;
    /** Limit the results to billing groups whose names have the given prefix. */
    namePrefixFilter?: string;
  };

  export class ListBillingGroupsError extends ApiError {
    declare readonly payload:
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListBillingGroupsError> = [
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
    ];
  }

  export type ListThingsInBillingGroupRequest = {
    /** The name of the billing group. */
    billingGroupName: string;
    /**
     * To retrieve the next set of results, the nextToken value from a previous response; otherwise
     * null to receive the first set of results.
     */
    nextToken?: string;
    /** The maximum number of results to return per request. */
    maxResults?: number;
  };

  export class ListThingsInBillingGroupError extends ApiError {
    declare readonly payload:
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListThingsInBillingGroupError> = [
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
    ];
  }

  export type RemoveThingFromBillingGroupRequest = {
    body?: BillingGroupsRemoveThingFromBillingGroupRequest;
  };

  export class RemoveThingFromBillingGroupError extends ApiError {
    declare readonly payload:
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Undeclared;

    static readonly errors: ErrorDecoders<RemoveThingFromBillingGroupError> = [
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
    ];
  }

  export type UpdateBillingGroupRequest = {
    /** The name of the billing group. */
    billingGroupName: string;
    body?: BillingGroupsRequestUpdateBillingGroup;
  };

  export class UpdateBillingGroupError extends ApiError {
    declare readonly payload:
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"versionConflictException", VersionConflictException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateBillingGroupError> = [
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
        on: 409,
        kind: "versionConflictException",
        decode: { kind: "json", schema: versionConflictExceptionSchema },
      },
    ];
  }
}
