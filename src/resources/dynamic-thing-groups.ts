import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  createDynamicThingGroupResponseSchema,
  type CreateDynamicThingGroupResponse,
} from "../models/create-dynamic-thing-group-response.js";
import {
  dynamicThingGroupsRequestUpdateDynamicThingGroupSchema,
  type DynamicThingGroupsRequestUpdateDynamicThingGroup,
} from "../models/dynamic-thing-groups-request-update-dynamic-thing-group.js";
import {
  dynamicThingGroupsRequestSchema,
  type DynamicThingGroupsRequest,
} from "../models/dynamic-thing-groups-request.js";
import {
  internalFailureExceptionSchema,
  type InternalFailureException,
} from "../models/internal-failure-exception.js";
import {
  invalidQueryExceptionSchema,
  type InvalidQueryException,
} from "../models/invalid-query-exception.js";
import {
  invalidRequestExceptionSchema,
  type InvalidRequestException,
} from "../models/invalid-request-exception.js";
import {
  limitExceededExceptionSchema,
  type LimitExceededException,
} from "../models/limit-exceeded-exception.js";
import {
  resourceAlreadyExistsExceptionSchema,
  type ResourceAlreadyExistsException,
} from "../models/resource-already-exists-exception.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import {
  updateDynamicThingGroupResponseSchema,
  type UpdateDynamicThingGroupResponse,
} from "../models/update-dynamic-thing-group-response.js";
import {
  versionConflictExceptionSchema,
  type VersionConflictException,
} from "../models/version-conflict-exception.js";
import type { Servers } from "../servers.js";

export class DynamicThingGroups {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Dynamic Thing Group
   *
   * @remarks
   * Creates a dynamic thing group. Requires permission to access the CreateDynamicThingGroup
   * action.
   *
   * @returns Success
   *
   * @throws {@link DynamicThingGroups.CreateDynamicThingGroupError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createDynamicThingGroup(
    request: DynamicThingGroups.CreateDynamicThingGroupRequest,
    options?: RequestOptions,
  ): ApiPromise<CreateDynamicThingGroupResponse, DynamicThingGroups.CreateDynamicThingGroupError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/dynamic-thing-groups/{thingGroupName}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "thingGroupName", value: request.thingGroupName, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => dynamicThingGroupsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createDynamicThingGroupResponseSchema },
        errorFactory: DynamicThingGroups.CreateDynamicThingGroupError,
      },
      options,
    );
  }

  /**
   * Delete Dynamic Thing Group
   *
   * @remarks
   * Deletes a dynamic thing group. Requires permission to access the DeleteDynamicThingGroup
   * action.
   *
   * @returns Success
   *
   * @throws {@link DynamicThingGroups.DeleteDynamicThingGroupError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteDynamicThingGroup(
    request: DynamicThingGroups.DeleteDynamicThingGroupRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, DynamicThingGroups.DeleteDynamicThingGroupError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/dynamic-thing-groups/{thingGroupName}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "thingGroupName", value: request.thingGroupName, schema: s.string() }],
        query: [{ name: "expectedVersion", value: request.expectedVersion, schema: s.optional(s.int()) }],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: DynamicThingGroups.DeleteDynamicThingGroupError,
      },
      options,
    );
  }

  /**
   * Update Dynamic Thing Group
   *
   * @remarks
   * Updates a dynamic thing group. Requires permission to access the UpdateDynamicThingGroup
   * action.
   *
   * @returns Success
   *
   * @throws {@link DynamicThingGroups.UpdateDynamicThingGroupError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateDynamicThingGroup(
    request: DynamicThingGroups.UpdateDynamicThingGroupRequest,
    options?: RequestOptions,
  ): ApiPromise<UpdateDynamicThingGroupResponse, DynamicThingGroups.UpdateDynamicThingGroupError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default("/dynamic-thing-groups/{thingGroupName}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "thingGroupName", value: request.thingGroupName, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => dynamicThingGroupsRequestUpdateDynamicThingGroupSchema)),
        },
      },
      {
        success: { kind: "json", schema: updateDynamicThingGroupResponseSchema },
        errorFactory: DynamicThingGroups.UpdateDynamicThingGroupError,
      },
      options,
    );
  }
}

export namespace DynamicThingGroups {
  export type CreateDynamicThingGroupRequest = {
    /** The dynamic thing group name to create. */
    thingGroupName: string;
    body?: DynamicThingGroupsRequest;
  };

  export class CreateDynamicThingGroupError extends ApiError {
    declare readonly payload:
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidQueryException", InvalidQueryException>
      | Declared<"limitExceededException", LimitExceededException>
      | Declared<"resourceAlreadyExistsException", ResourceAlreadyExistsException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateDynamicThingGroupError> = [
      {
        on: 500,
        kind: "internalFailureException",
        decode: { kind: "json", schema: internalFailureExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidQueryException",
        decode: { kind: "json", schema: invalidQueryExceptionSchema },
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
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
    ];
  }

  export type DeleteDynamicThingGroupRequest = {
    /** The name of the dynamic thing group to delete. */
    thingGroupName: string;
    /** The expected version of the dynamic thing group to delete. */
    expectedVersion?: number;
  };

  export class DeleteDynamicThingGroupError extends ApiError {
    declare readonly payload:
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"versionConflictException", VersionConflictException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteDynamicThingGroupError> = [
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

  export type UpdateDynamicThingGroupRequest = {
    /** The name of the dynamic thing group to update. */
    thingGroupName: string;
    body?: DynamicThingGroupsRequestUpdateDynamicThingGroup;
  };

  export class UpdateDynamicThingGroupError extends ApiError {
    declare readonly payload:
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidQueryException", InvalidQueryException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"versionConflictException", VersionConflictException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateDynamicThingGroupError> = [
      {
        on: 500,
        kind: "internalFailureException",
        decode: { kind: "json", schema: internalFailureExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidQueryException",
        decode: { kind: "json", schema: invalidQueryExceptionSchema },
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
