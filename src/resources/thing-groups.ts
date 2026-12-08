import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  createThingGroupResponseSchema,
  type CreateThingGroupResponse,
} from "../models/create-thing-group-response.js";
import {
  describeThingGroupResponseSchema,
  type DescribeThingGroupResponse,
} from "../models/describe-thing-group-response.js";
import {
  internalFailureExceptionSchema,
  type InternalFailureException,
} from "../models/internal-failure-exception.js";
import {
  invalidRequestExceptionSchema,
  type InvalidRequestException,
} from "../models/invalid-request-exception.js";
import {
  listThingGroupsForThingResponseSchema,
  type ListThingGroupsForThingResponse,
} from "../models/list-thing-groups-for-thing-response.js";
import {
  listThingGroupsResponseSchema,
  type ListThingGroupsResponse,
} from "../models/list-thing-groups-response.js";
import {
  listThingsInThingGroupResponseSchema,
  type ListThingsInThingGroupResponse,
} from "../models/list-things-in-thing-group-response.js";
import {
  resourceAlreadyExistsExceptionSchema,
  type ResourceAlreadyExistsException,
} from "../models/resource-already-exists-exception.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import {
  thingGroupsAddThingToThingGroupRequestSchema,
  type ThingGroupsAddThingToThingGroupRequest,
} from "../models/thing-groups-add-thing-to-thing-group-request.js";
import {
  thingGroupsRemoveThingFromThingGroupRequestSchema,
  type ThingGroupsRemoveThingFromThingGroupRequest,
} from "../models/thing-groups-remove-thing-from-thing-group-request.js";
import {
  thingGroupsRequestUpdateThingGroupSchema,
  type ThingGroupsRequestUpdateThingGroup,
} from "../models/thing-groups-request-update-thing-group.js";
import { thingGroupsRequestSchema, type ThingGroupsRequest } from "../models/thing-groups-request.js";
import {
  thingGroupsUpdateThingGroupsForThingRequestSchema,
  type ThingGroupsUpdateThingGroupsForThingRequest,
} from "../models/thing-groups-update-thing-groups-for-thing-request.js";
import {
  updateThingGroupResponseSchema,
  type UpdateThingGroupResponse,
} from "../models/update-thing-group-response.js";
import {
  versionConflictExceptionSchema,
  type VersionConflictException,
} from "../models/version-conflict-exception.js";
import type { Servers } from "../servers.js";

export class ThingGroups {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Add Thing To Thing Group
   *
   * @remarks
   * Adds a thing to a thing group. Requires permission to access the AddThingToThingGroup action.
   *
   * @returns Success
   *
   * @throws {@link ThingGroups.AddThingToThingGroupError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  addThingToThingGroup(
    request: ThingGroups.AddThingToThingGroupRequest = {},
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, ThingGroups.AddThingToThingGroupError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/thing-groups/addThingToThingGroup"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => thingGroupsAddThingToThingGroupRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: ThingGroups.AddThingToThingGroupError,
      },
      options,
    );
  }

  /**
   * Create Thing Group
   *
   * @remarks
   * Create a thing group. This is a control plane operation. See Authorization for information
   * about authorizing control plane actions. If the ThingGroup that you create has the exact same
   * attributes as an existing ThingGroup, you will get a 200 success response. Requires permission
   * to access the CreateThingGroup action.
   *
   * @returns Success
   *
   * @throws {@link ThingGroups.CreateThingGroupError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createThingGroup(
    request: ThingGroups.CreateThingGroupRequest,
    options?: RequestOptions,
  ): ApiPromise<CreateThingGroupResponse, ThingGroups.CreateThingGroupError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/thing-groups/{thingGroupName}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "thingGroupName", value: request.thingGroupName, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => thingGroupsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createThingGroupResponseSchema },
        errorFactory: ThingGroups.CreateThingGroupError,
      },
      options,
    );
  }

  /**
   * Delete Thing Group
   *
   * @remarks
   * Deletes a thing group. Requires permission to access the DeleteThingGroup action.
   *
   * @returns Success
   *
   * @throws {@link ThingGroups.DeleteThingGroupError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteThingGroup(
    request: ThingGroups.DeleteThingGroupRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, ThingGroups.DeleteThingGroupError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/thing-groups/{thingGroupName}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "thingGroupName", value: request.thingGroupName, schema: s.string() }],
        query: [{ name: "expectedVersion", value: request.expectedVersion, schema: s.optional(s.int()) }],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: ThingGroups.DeleteThingGroupError,
      },
      options,
    );
  }

  /**
   * Describe Thing Group
   *
   * @remarks
   * Describe a thing group. Requires permission to access the DescribeThingGroup action.
   *
   * @returns Success
   *
   * @throws {@link ThingGroups.DescribeThingGroupError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeThingGroup(
    request: ThingGroups.DescribeThingGroupRequest,
    options?: RequestOptions,
  ): ApiPromise<DescribeThingGroupResponse, ThingGroups.DescribeThingGroupError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/thing-groups/{thingGroupName}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "thingGroupName", value: request.thingGroupName, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: describeThingGroupResponseSchema },
        errorFactory: ThingGroups.DescribeThingGroupError,
      },
      options,
    );
  }

  /**
   * List Thing Groups
   *
   * @remarks
   * List the thing groups in your account. Requires permission to access the ListThingGroups
   * action.
   *
   * @returns Success
   *
   * @throws {@link ThingGroups.ListThingGroupsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listThingGroups(
    request: ThingGroups.ListThingGroupsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListThingGroupsResponse, ThingGroups.ListThingGroupsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/thing-groups"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "parentGroup", value: request.parentGroup, schema: s.optional(s.string()) },
          { name: "namePrefixFilter", value: request.namePrefixFilter, schema: s.optional(s.string()) },
          { name: "recursive", value: request.recursive, schema: s.optional(s.boolean()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listThingGroupsResponseSchema },
        errorFactory: ThingGroups.ListThingGroupsError,
      },
      options,
    );
  }

  /**
   * List Thing Groups For Thing
   *
   * @remarks
   * List the thing groups to which the specified thing belongs. Requires permission to access the
   * ListThingGroupsForThing action.
   *
   * @returns Success
   *
   * @throws {@link ThingGroups.ListThingGroupsForThingError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listThingGroupsForThing(
    request: ThingGroups.ListThingGroupsForThingRequest,
    options?: RequestOptions,
  ): ApiPromise<ListThingGroupsForThingResponse, ThingGroups.ListThingGroupsForThingError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/things/{thingName}/thing-groups"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "thingName", value: request.thingName, schema: s.string() }],
        query: [
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listThingGroupsForThingResponseSchema },
        errorFactory: ThingGroups.ListThingGroupsForThingError,
      },
      options,
    );
  }

  /**
   * List Things In Thing Group
   *
   * @remarks
   * Lists the things in the specified group. Requires permission to access the
   * ListThingsInThingGroup action.
   *
   * @returns Success
   *
   * @throws {@link ThingGroups.ListThingsInThingGroupError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listThingsInThingGroup(
    request: ThingGroups.ListThingsInThingGroupRequest,
    options?: RequestOptions,
  ): ApiPromise<ListThingsInThingGroupResponse, ThingGroups.ListThingsInThingGroupError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/thing-groups/{thingGroupName}/things"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "thingGroupName", value: request.thingGroupName, schema: s.string() }],
        query: [
          { name: "recursive", value: request.recursive, schema: s.optional(s.boolean()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listThingsInThingGroupResponseSchema },
        errorFactory: ThingGroups.ListThingsInThingGroupError,
      },
      options,
    );
  }

  /**
   * Remove Thing From Thing Group
   *
   * @remarks
   * Remove the specified thing from the specified group. You must specify either a thingGroupArn or
   * a thingGroupName to identify the thing group and either a thingArn or a thingName to identify
   * the thing to remove from the thing group. Requires permission to access the
   * RemoveThingFromThingGroup action.
   *
   * @returns Success
   *
   * @throws {@link ThingGroups.RemoveThingFromThingGroupError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  removeThingFromThingGroup(
    request: ThingGroups.RemoveThingFromThingGroupRequest = {},
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, ThingGroups.RemoveThingFromThingGroupError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/thing-groups/removeThingFromThingGroup"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => thingGroupsRemoveThingFromThingGroupRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: ThingGroups.RemoveThingFromThingGroupError,
      },
      options,
    );
  }

  /**
   * Update Thing Group
   *
   * @remarks
   * Update a thing group. Requires permission to access the UpdateThingGroup action.
   *
   * @returns Success
   *
   * @throws {@link ThingGroups.UpdateThingGroupError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateThingGroup(
    request: ThingGroups.UpdateThingGroupRequest,
    options?: RequestOptions,
  ): ApiPromise<UpdateThingGroupResponse, ThingGroups.UpdateThingGroupError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default("/thing-groups/{thingGroupName}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "thingGroupName", value: request.thingGroupName, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => thingGroupsRequestUpdateThingGroupSchema)),
        },
      },
      {
        success: { kind: "json", schema: updateThingGroupResponseSchema },
        errorFactory: ThingGroups.UpdateThingGroupError,
      },
      options,
    );
  }

  /**
   * Update Thing Groups For Thing
   *
   * @remarks
   * Updates the groups to which the thing belongs. Requires permission to access the
   * UpdateThingGroupsForThing action.
   *
   * @returns Success
   *
   * @throws {@link ThingGroups.UpdateThingGroupsForThingError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateThingGroupsForThing(
    request: ThingGroups.UpdateThingGroupsForThingRequest = {},
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, ThingGroups.UpdateThingGroupsForThingError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/thing-groups/updateThingGroupsForThing"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => thingGroupsUpdateThingGroupsForThingRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: ThingGroups.UpdateThingGroupsForThingError,
      },
      options,
    );
  }
}

export namespace ThingGroups {
  export type AddThingToThingGroupRequest = {
    body?: ThingGroupsAddThingToThingGroupRequest;
  };

  export class AddThingToThingGroupError extends ApiError {
    declare readonly payload:
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Undeclared;

    static readonly errors: ErrorDecoders<AddThingToThingGroupError> = [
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

  export type CreateThingGroupRequest = {
    /** The thing group name to create. */
    thingGroupName: string;
    body?: ThingGroupsRequest;
  };

  export class CreateThingGroupError extends ApiError {
    declare readonly payload:
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceAlreadyExistsException", ResourceAlreadyExistsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateThingGroupError> = [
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

  export type DeleteThingGroupRequest = {
    /** The name of the thing group to delete. */
    thingGroupName: string;
    /** The expected version of the thing group to delete. */
    expectedVersion?: number;
  };

  export class DeleteThingGroupError extends ApiError {
    declare readonly payload:
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"versionConflictException", VersionConflictException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteThingGroupError> = [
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

  export type DescribeThingGroupRequest = {
    /** The name of the thing group. */
    thingGroupName: string;
  };

  export class DescribeThingGroupError extends ApiError {
    declare readonly payload:
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeThingGroupError> = [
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

  export type ListThingGroupsRequest = {
    /**
     * To retrieve the next set of results, the nextToken value from a previous response; otherwise
     * null to receive the first set of results.
     */
    nextToken?: string;
    /** The maximum number of results to return at one time. */
    maxResults?: number;
    /** A filter that limits the results to those with the specified parent group. */
    parentGroup?: string;
    /** A filter that limits the results to those with the specified name prefix. */
    namePrefixFilter?: string;
    /** If true, return child groups as well. */
    recursive?: boolean;
  };

  export class ListThingGroupsError extends ApiError {
    declare readonly payload:
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListThingGroupsError> = [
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

  export type ListThingGroupsForThingRequest = {
    /** The thing name. */
    thingName: string;
    /**
     * To retrieve the next set of results, the nextToken value from a previous response; otherwise
     * null to receive the first set of results.
     */
    nextToken?: string;
    /** The maximum number of results to return at one time. */
    maxResults?: number;
  };

  export class ListThingGroupsForThingError extends ApiError {
    declare readonly payload:
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListThingGroupsForThingError> = [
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

  export type ListThingsInThingGroupRequest = {
    /** The thing group name. */
    thingGroupName: string;
    /** When true, list things in this thing group and in all child groups as well. */
    recursive?: boolean;
    /**
     * To retrieve the next set of results, the nextToken value from a previous response; otherwise
     * null to receive the first set of results.
     */
    nextToken?: string;
    /** The maximum number of results to return at one time. */
    maxResults?: number;
  };

  export class ListThingsInThingGroupError extends ApiError {
    declare readonly payload:
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListThingsInThingGroupError> = [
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

  export type RemoveThingFromThingGroupRequest = {
    body?: ThingGroupsRemoveThingFromThingGroupRequest;
  };

  export class RemoveThingFromThingGroupError extends ApiError {
    declare readonly payload:
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Undeclared;

    static readonly errors: ErrorDecoders<RemoveThingFromThingGroupError> = [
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

  export type UpdateThingGroupRequest = {
    /** The thing group to update. */
    thingGroupName: string;
    body?: ThingGroupsRequestUpdateThingGroup;
  };

  export class UpdateThingGroupError extends ApiError {
    declare readonly payload:
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"versionConflictException", VersionConflictException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateThingGroupError> = [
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

  export type UpdateThingGroupsForThingRequest = {
    body?: ThingGroupsUpdateThingGroupsForThingRequest;
  };

  export class UpdateThingGroupsForThingError extends ApiError {
    declare readonly payload:
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateThingGroupsForThingError> = [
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
}
