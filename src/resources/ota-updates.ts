import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  createOtaUpdateResponseSchema,
  type CreateOtaUpdateResponse,
} from "../models/create-ota-update-response.js";
import { getOtaUpdateResponseSchema, type GetOtaUpdateResponse } from "../models/get-ota-update-response.js";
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
  listOtaUpdatesResponseSchema,
  type ListOtaUpdatesResponse,
} from "../models/list-ota-updates-response.js";
import {
  otaUpdateStatusListOtaUpdatesSchema,
  type OtaUpdateStatusListOtaUpdates,
} from "../models/ota-update-status-list-ota-updates.js";
import { otaUpdatesRequestSchema, type OtaUpdatesRequest } from "../models/ota-updates-request.js";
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
  versionConflictExceptionSchema,
  type VersionConflictException,
} from "../models/version-conflict-exception.js";
import type { Servers } from "../servers.js";

export class OtaUpdates {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create OTAUpdate
   *
   * @remarks
   * Creates an IoT OTA update on a target group of things or groups. Requires permission to access
   * the CreateOTAUpdate action.
   *
   * @returns Success
   *
   * @throws {@link OtaUpdates.CreateOtaUpdateError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createOtaUpdate(
    request: OtaUpdates.CreateOtaUpdateRequest,
    options?: RequestOptions,
  ): ApiPromise<CreateOtaUpdateResponse, OtaUpdates.CreateOtaUpdateError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/otaUpdates/{otaUpdateId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "otaUpdateId", value: request.otaUpdateId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => otaUpdatesRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createOtaUpdateResponseSchema },
        errorFactory: OtaUpdates.CreateOtaUpdateError,
      },
      options,
    );
  }

  /**
   * Delete OTAUpdate
   *
   * @remarks
   * Delete an OTA update. Requires permission to access the DeleteOTAUpdate action.
   *
   * @returns Success
   *
   * @throws {@link OtaUpdates.DeleteOtaUpdateError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteOtaUpdate(
    request: OtaUpdates.DeleteOtaUpdateRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, OtaUpdates.DeleteOtaUpdateError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/otaUpdates/{otaUpdateId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "otaUpdateId", value: request.otaUpdateId, schema: s.string() }],
        query: [
          { name: "deleteStream", value: request.deleteStream, schema: s.optional(s.boolean()) },
          { name: "forceDeleteAWSJob", value: request.forceDeleteAwsJob, schema: s.optional(s.boolean()) },
        ],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: OtaUpdates.DeleteOtaUpdateError,
      },
      options,
    );
  }

  /**
   * Get OTAUpdate
   *
   * @remarks
   * Gets an OTA update. Requires permission to access the GetOTAUpdate action.
   *
   * @returns Success
   *
   * @throws {@link OtaUpdates.GetOtaUpdateError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getOtaUpdate(
    request: OtaUpdates.GetOtaUpdateRequest,
    options?: RequestOptions,
  ): ApiPromise<GetOtaUpdateResponse, OtaUpdates.GetOtaUpdateError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/otaUpdates/{otaUpdateId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "otaUpdateId", value: request.otaUpdateId, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getOtaUpdateResponseSchema },
        errorFactory: OtaUpdates.GetOtaUpdateError,
      },
      options,
    );
  }

  /**
   * List OTAUpdates
   *
   * @remarks
   * Lists OTA updates. Requires permission to access the ListOTAUpdates action.
   *
   * @returns Success
   *
   * @throws {@link OtaUpdates.ListOtaUpdatesError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listOtaUpdates(
    request: OtaUpdates.ListOtaUpdatesRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListOtaUpdatesResponse, OtaUpdates.ListOtaUpdatesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/otaUpdates"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          {
            name: "otaUpdateStatus",
            value: request.otaUpdateStatus,
            schema: s.optional(s.lazy(() => otaUpdateStatusListOtaUpdatesSchema)),
          },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listOtaUpdatesResponseSchema },
        errorFactory: OtaUpdates.ListOtaUpdatesError,
      },
      options,
    );
  }
}

export namespace OtaUpdates {
  export type CreateOtaUpdateRequest = {
    /** The ID of the OTA update to be created. */
    otaUpdateId: string;
    body?: OtaUpdatesRequest;
  };

  export class CreateOtaUpdateError extends ApiError {
    declare readonly payload:
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"limitExceededException", LimitExceededException>
      | Declared<"resourceAlreadyExistsException", ResourceAlreadyExistsException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateOtaUpdateError> = [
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

  export type DeleteOtaUpdateRequest = {
    /** The ID of the OTA update to delete. */
    otaUpdateId: string;
    /**
     * When true, the stream created by the OTAUpdate process is deleted when the OTA update is
     * deleted. Ignored if the stream specified in the OTAUpdate is supplied by the user.
     */
    deleteStream?: boolean;
    /**
     * When true, deletes the IoT job created by the OTAUpdate process even if it is "IN_PROGRESS".
     * Otherwise, if the job is not in a terminal state ("COMPLETED" or "CANCELED") an exception
     * will occur. The default is false.
     */
    forceDeleteAwsJob?: boolean;
  };

  export class DeleteOtaUpdateError extends ApiError {
    declare readonly payload:
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Declared<"versionConflictException", VersionConflictException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteOtaUpdateError> = [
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
        kind: "versionConflictException",
        decode: { kind: "json", schema: versionConflictExceptionSchema },
      },
    ];
  }

  export type GetOtaUpdateRequest = {
    /** The OTA update ID. */
    otaUpdateId: string;
  };

  export class GetOtaUpdateError extends ApiError {
    declare readonly payload:
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetOtaUpdateError> = [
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

  export type ListOtaUpdatesRequest = {
    /** The maximum number of results to return at one time. */
    maxResults?: number;
    /** A token used to retrieve the next set of results. */
    nextToken?: string;
    /** The OTA update job status. */
    otaUpdateStatus?: OtaUpdateStatusListOtaUpdates;
  };

  export class ListOtaUpdatesError extends ApiError {
    declare readonly payload:
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListOtaUpdatesError> = [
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
}
