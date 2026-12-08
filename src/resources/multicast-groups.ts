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
  createMulticastGroupResponseSchema,
  type CreateMulticastGroupResponse,
} from "../models/create-multicast-group-response.js";
import {
  fuotaTasksMulticastGroupRequestSchema,
  type FuotaTasksMulticastGroupRequest,
} from "../models/fuota-tasks-multicast-group-request.js";
import {
  getMulticastGroupResponseSchema,
  type GetMulticastGroupResponse,
} from "../models/get-multicast-group-response.js";
import {
  listMulticastGroupsByFuotaTaskResponseSchema,
  type ListMulticastGroupsByFuotaTaskResponse,
} from "../models/list-multicast-groups-by-fuota-task-response.js";
import {
  listMulticastGroupsResponseSchema,
  type ListMulticastGroupsResponse,
} from "../models/list-multicast-groups-response.js";
import {
  multicastGroupsRequestUpdateMulticastGroupSchema,
  type MulticastGroupsRequestUpdateMulticastGroup,
} from "../models/multicast-groups-request-update-multicast-group.js";
import {
  multicastGroupsRequestSchema,
  type MulticastGroupsRequest,
} from "../models/multicast-groups-request.js";
import type { Servers } from "../servers.js";

export class MulticastGroups {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Associate Multicast Group With Fuota Task
   *
   * @remarks
   * Associate a multicast group with a FUOTA task.
   *
   * @returns Success
   *
   * @throws {@link MulticastGroups.AssociateMulticastGroupWithFuotaTaskError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  associateMulticastGroupWithFuotaTask(
    request: MulticastGroups.AssociateMulticastGroupWithFuotaTaskRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, MulticastGroups.AssociateMulticastGroupWithFuotaTaskError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.secondary("/fuota-tasks/{Id}/multicast-group"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "Id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => fuotaTasksMulticastGroupRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: MulticastGroups.AssociateMulticastGroupWithFuotaTaskError,
      },
      options,
    );
  }

  /**
   * Create Multicast Group
   *
   * @remarks
   * Creates a multicast group.
   *
   * @returns Success
   *
   * @throws {@link MulticastGroups.CreateMulticastGroupError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createMulticastGroup(
    request: MulticastGroups.CreateMulticastGroupRequest = {},
    options?: RequestOptions,
  ): ApiPromise<CreateMulticastGroupResponse, MulticastGroups.CreateMulticastGroupError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/multicast-groups"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => multicastGroupsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createMulticastGroupResponseSchema },
        errorFactory: MulticastGroups.CreateMulticastGroupError,
      },
      options,
    );
  }

  /**
   * Delete Multicast Group
   *
   * @remarks
   * Deletes a multicast group if it is not in use by a FUOTA task.
   *
   * @returns Success
   *
   * @throws {@link MulticastGroups.DeleteMulticastGroupError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteMulticastGroup(
    request: MulticastGroups.DeleteMulticastGroupRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, MulticastGroups.DeleteMulticastGroupError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.secondary("/multicast-groups/{Id}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "Id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: MulticastGroups.DeleteMulticastGroupError,
      },
      options,
    );
  }

  /**
   * Disassociate Multicast Group From Fuota Task
   *
   * @remarks
   * Disassociates a multicast group from a FUOTA task.
   *
   * @returns Success
   *
   * @throws {@link MulticastGroups.DisassociateMulticastGroupFromFuotaTaskError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  disassociateMulticastGroupFromFuotaTask(
    request: MulticastGroups.DisassociateMulticastGroupFromFuotaTaskRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, MulticastGroups.DisassociateMulticastGroupFromFuotaTaskError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.secondary("/fuota-tasks/{Id}/multicast-groups/{MulticastGroupId}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "Id", value: request.id, schema: s.string() },
          { name: "MulticastGroupId", value: request.multicastGroupId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: MulticastGroups.DisassociateMulticastGroupFromFuotaTaskError,
      },
      options,
    );
  }

  /**
   * Get Multicast Group
   *
   * @remarks
   * Gets information about a multicast group.
   *
   * @returns Success
   *
   * @throws {@link MulticastGroups.GetMulticastGroupError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getMulticastGroup(
    request: MulticastGroups.GetMulticastGroupRequest,
    options?: RequestOptions,
  ): ApiPromise<GetMulticastGroupResponse, MulticastGroups.GetMulticastGroupError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.secondary("/multicast-groups/{Id}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "Id", value: request.id, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getMulticastGroupResponseSchema },
        errorFactory: MulticastGroups.GetMulticastGroupError,
      },
      options,
    );
  }

  /**
   * List Multicast Groups
   *
   * @remarks
   * Lists the multicast groups registered to your AWS account.
   *
   * @returns Success
   *
   * @throws {@link MulticastGroups.ListMulticastGroupsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listMulticastGroups(
    request: MulticastGroups.ListMulticastGroupsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListMulticastGroupsResponse, MulticastGroups.ListMulticastGroupsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.secondary("/multicast-groups"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listMulticastGroupsResponseSchema },
        errorFactory: MulticastGroups.ListMulticastGroupsError,
      },
      options,
    );
  }

  /**
   * List Multicast Groups By Fuota Task
   *
   * @remarks
   * List all multicast groups associated with a FUOTA task.
   *
   * @returns Success
   *
   * @throws {@link MulticastGroups.ListMulticastGroupsByFuotaTaskError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listMulticastGroupsByFuotaTask(
    request: MulticastGroups.ListMulticastGroupsByFuotaTaskRequest,
    options?: RequestOptions,
  ): ApiPromise<ListMulticastGroupsByFuotaTaskResponse, MulticastGroups.ListMulticastGroupsByFuotaTaskError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.secondary("/fuota-tasks/{Id}/multicast-groups"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "Id", value: request.id, schema: s.string() }],
        query: [
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listMulticastGroupsByFuotaTaskResponseSchema },
        errorFactory: MulticastGroups.ListMulticastGroupsByFuotaTaskError,
      },
      options,
    );
  }

  /**
   * Update Multicast Group
   *
   * @remarks
   * Updates properties of a multicast group session.
   *
   * @returns Success
   *
   * @throws {@link MulticastGroups.UpdateMulticastGroupError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateMulticastGroup(
    request: MulticastGroups.UpdateMulticastGroupRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, MulticastGroups.UpdateMulticastGroupError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.secondary("/multicast-groups/{Id}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "Id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => multicastGroupsRequestUpdateMulticastGroupSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: MulticastGroups.UpdateMulticastGroupError,
      },
      options,
    );
  }
}

export namespace MulticastGroups {
  export type AssociateMulticastGroupWithFuotaTaskRequest = {
    id: string;
    body?: FuotaTasksMulticastGroupRequest;
  };

  export class AssociateMulticastGroupWithFuotaTaskError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"apiIotwirelessConflictException", ApiIotwirelessConflictException>
      | Declared<"apiIotwirelessInternalServerException", ApiIotwirelessInternalServerException>
      | Declared<"apiIotwirelessResourceNotFoundException", ApiIotwirelessResourceNotFoundException>
      | Declared<"apiIotwirelessThrottlingException", ApiIotwirelessThrottlingException>
      | Declared<"apiIotwirelessValidationException", ApiIotwirelessValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<AssociateMulticastGroupWithFuotaTaskError> = [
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

  export type CreateMulticastGroupRequest = {
    body?: MulticastGroupsRequest;
  };

  export class CreateMulticastGroupError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"apiIotwirelessConflictException", ApiIotwirelessConflictException>
      | Declared<"apiIotwirelessInternalServerException", ApiIotwirelessInternalServerException>
      | Declared<"apiIotwirelessResourceNotFoundException", ApiIotwirelessResourceNotFoundException>
      | Declared<"apiIotwirelessThrottlingException", ApiIotwirelessThrottlingException>
      | Declared<"apiIotwirelessValidationException", ApiIotwirelessValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateMulticastGroupError> = [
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

  export type DeleteMulticastGroupRequest = {
    id: string;
  };

  export class DeleteMulticastGroupError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"apiIotwirelessConflictException", ApiIotwirelessConflictException>
      | Declared<"apiIotwirelessInternalServerException", ApiIotwirelessInternalServerException>
      | Declared<"apiIotwirelessResourceNotFoundException", ApiIotwirelessResourceNotFoundException>
      | Declared<"apiIotwirelessThrottlingException", ApiIotwirelessThrottlingException>
      | Declared<"apiIotwirelessValidationException", ApiIotwirelessValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteMulticastGroupError> = [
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

  export type DisassociateMulticastGroupFromFuotaTaskRequest = {
    id: string;
    multicastGroupId: string;
  };

  export class DisassociateMulticastGroupFromFuotaTaskError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"apiIotwirelessConflictException", ApiIotwirelessConflictException>
      | Declared<"apiIotwirelessInternalServerException", ApiIotwirelessInternalServerException>
      | Declared<"apiIotwirelessResourceNotFoundException", ApiIotwirelessResourceNotFoundException>
      | Declared<"apiIotwirelessValidationException", ApiIotwirelessValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DisassociateMulticastGroupFromFuotaTaskError> = [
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
        on: 400,
        kind: "apiIotwirelessValidationException",
        decode: { kind: "json", schema: apiIotwirelessValidationExceptionSchema },
      },
    ];
  }

  export type GetMulticastGroupRequest = {
    id: string;
  };

  export class GetMulticastGroupError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"apiIotwirelessInternalServerException", ApiIotwirelessInternalServerException>
      | Declared<"apiIotwirelessResourceNotFoundException", ApiIotwirelessResourceNotFoundException>
      | Declared<"apiIotwirelessThrottlingException", ApiIotwirelessThrottlingException>
      | Declared<"apiIotwirelessValidationException", ApiIotwirelessValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetMulticastGroupError> = [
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

  export type ListMulticastGroupsRequest = {
    /**
     * To retrieve the next set of results, the nextToken value from a previous response; otherwise
     * null to receive the first set of results.
     */
    nextToken?: string;
    maxResults?: number;
  };

  export class ListMulticastGroupsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"apiIotwirelessInternalServerException", ApiIotwirelessInternalServerException>
      | Declared<"apiIotwirelessThrottlingException", ApiIotwirelessThrottlingException>
      | Declared<"apiIotwirelessValidationException", ApiIotwirelessValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListMulticastGroupsError> = [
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

  export type ListMulticastGroupsByFuotaTaskRequest = {
    id: string;
    /**
     * To retrieve the next set of results, the nextToken value from a previous response; otherwise
     * null to receive the first set of results.
     */
    nextToken?: string;
    maxResults?: number;
  };

  export class ListMulticastGroupsByFuotaTaskError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"apiIotwirelessInternalServerException", ApiIotwirelessInternalServerException>
      | Declared<"apiIotwirelessResourceNotFoundException", ApiIotwirelessResourceNotFoundException>
      | Declared<"apiIotwirelessThrottlingException", ApiIotwirelessThrottlingException>
      | Declared<"apiIotwirelessValidationException", ApiIotwirelessValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListMulticastGroupsByFuotaTaskError> = [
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

  export type UpdateMulticastGroupRequest = {
    id: string;
    body?: MulticastGroupsRequestUpdateMulticastGroup;
  };

  export class UpdateMulticastGroupError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"apiIotwirelessConflictException", ApiIotwirelessConflictException>
      | Declared<"apiIotwirelessInternalServerException", ApiIotwirelessInternalServerException>
      | Declared<"apiIotwirelessResourceNotFoundException", ApiIotwirelessResourceNotFoundException>
      | Declared<"apiIotwirelessThrottlingException", ApiIotwirelessThrottlingException>
      | Declared<"apiIotwirelessValidationException", ApiIotwirelessValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateMulticastGroupError> = [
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
}
