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
  getLogLevelsByResourceTypesResponseSchema,
  type GetLogLevelsByResourceTypesResponse,
} from "../models/get-log-levels-by-resource-types-response.js";
import {
  getResourceLogLevelResponseSchema,
  type GetResourceLogLevelResponse,
} from "../models/get-resource-log-level-response.js";
import {
  logLevelsRequestPutResourceLogLevelSchema,
  type LogLevelsRequestPutResourceLogLevel,
} from "../models/log-levels-request-put-resource-log-level.js";
import type { Servers } from "../servers.js";

export class LogLevels {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Get Log Levels By Resource Types
   *
   * @remarks
   * Returns current default log levels or log levels by resource types. Based on the resource type,
   * log levels can be returned for wireless device, wireless gateway, or FUOTA task log options.
   *
   * @returns Success
   *
   * @throws {@link LogLevels.GetLogLevelsByResourceTypesError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getLogLevelsByResourceTypes(
    options?: RequestOptions,
  ): ApiPromise<GetLogLevelsByResourceTypesResponse, LogLevels.GetLogLevelsByResourceTypesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.secondary("/log-levels"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getLogLevelsByResourceTypesResponseSchema },
        errorFactory: LogLevels.GetLogLevelsByResourceTypesError,
      },
      options,
    );
  }

  /**
   * Get Resource Log Level
   *
   * @remarks
   * Fetches the log-level override, if any, for a given resource ID and resource type..
   *
   * @returns Success
   *
   * @throws {@link LogLevels.GetResourceLogLevelError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getResourceLogLevel(
    request: LogLevels.GetResourceLogLevelRequest,
    options?: RequestOptions,
  ): ApiPromise<GetResourceLogLevelResponse, LogLevels.GetResourceLogLevelError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.secondary("/log-levels/{ResourceIdentifier}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "ResourceIdentifier", value: request.resourceIdentifier, schema: s.string() }],
        query: [{ name: "resourceType", value: request.resourceType, schema: s.string() }],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getResourceLogLevelResponseSchema },
        errorFactory: LogLevels.GetResourceLogLevelError,
      },
      options,
    );
  }

  /**
   * Put Resource Log Level
   *
   * @remarks
   * Sets the log-level override for a resource ID and resource type. A limit of 200 log level
   * override can be set per account.
   *
   * @returns Success
   *
   * @throws {@link LogLevels.PutResourceLogLevelError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  putResourceLogLevel(
    request: LogLevels.PutResourceLogLevelRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, LogLevels.PutResourceLogLevelError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.secondary("/log-levels/{ResourceIdentifier}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "ResourceIdentifier", value: request.resourceIdentifier, schema: s.string() }],
        query: [{ name: "resourceType", value: request.resourceType, schema: s.string() }],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => logLevelsRequestPutResourceLogLevelSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: LogLevels.PutResourceLogLevelError,
      },
      options,
    );
  }

  /**
   * Reset All Resource Log Levels
   *
   * @remarks
   * Removes the log-level overrides for all resources; wireless devices, wireless gateways, and
   * FUOTA tasks.
   *
   * @returns Success
   *
   * @throws {@link LogLevels.ResetAllResourceLogLevelsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  resetAllResourceLogLevels(
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, LogLevels.ResetAllResourceLogLevelsError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.secondary("/log-levels"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: LogLevels.ResetAllResourceLogLevelsError,
      },
      options,
    );
  }

  /**
   * Reset Resource Log Level
   *
   * @remarks
   * Removes the log-level override, if any, for a specific resource ID and resource type. It can be
   * used for a wireless device, a wireless gateway, or a FUOTA task.
   *
   * @returns Success
   *
   * @throws {@link LogLevels.ResetResourceLogLevelError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  resetResourceLogLevel(
    request: LogLevels.ResetResourceLogLevelRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, LogLevels.ResetResourceLogLevelError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.secondary("/log-levels/{ResourceIdentifier}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "ResourceIdentifier", value: request.resourceIdentifier, schema: s.string() }],
        query: [{ name: "resourceType", value: request.resourceType, schema: s.string() }],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: LogLevels.ResetResourceLogLevelError,
      },
      options,
    );
  }

  /**
   * Update Log Levels By Resource Types
   *
   * @remarks
   * Set default log level, or log levels by resource types. This can be for wireless device,
   * wireless gateway, or FUOTA task log options, and is used to control the log messages that'll be
   * displayed in CloudWatch.
   *
   * @returns Success
   *
   * @throws {@link LogLevels.UpdateLogLevelsByResourceTypesError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateLogLevelsByResourceTypes(
    request: LogLevels.UpdateLogLevelsByResourceTypesRequest = {},
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, LogLevels.UpdateLogLevelsByResourceTypesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/log-levels"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => getLogLevelsByResourceTypesResponseSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: LogLevels.UpdateLogLevelsByResourceTypesError,
      },
      options,
    );
  }
}

export namespace LogLevels {
  export class GetLogLevelsByResourceTypesError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"apiIotwirelessInternalServerException", ApiIotwirelessInternalServerException>
      | Declared<"apiIotwirelessResourceNotFoundException", ApiIotwirelessResourceNotFoundException>
      | Declared<"apiIotwirelessThrottlingException", ApiIotwirelessThrottlingException>
      | Declared<"apiIotwirelessValidationException", ApiIotwirelessValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetLogLevelsByResourceTypesError> = [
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

  export type GetResourceLogLevelRequest = {
    resourceIdentifier: string;
    /** The type of resource, which can be WirelessDevice, WirelessGateway, or FuotaTask. */
    resourceType: string;
  };

  export class GetResourceLogLevelError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"apiIotwirelessInternalServerException", ApiIotwirelessInternalServerException>
      | Declared<"apiIotwirelessResourceNotFoundException", ApiIotwirelessResourceNotFoundException>
      | Declared<"apiIotwirelessThrottlingException", ApiIotwirelessThrottlingException>
      | Declared<"apiIotwirelessValidationException", ApiIotwirelessValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetResourceLogLevelError> = [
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

  export type PutResourceLogLevelRequest = {
    resourceIdentifier: string;
    /** The type of resource, which can be WirelessDevice, WirelessGateway, or FuotaTask. */
    resourceType: string;
    body?: LogLevelsRequestPutResourceLogLevel;
  };

  export class PutResourceLogLevelError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"apiIotwirelessInternalServerException", ApiIotwirelessInternalServerException>
      | Declared<"apiIotwirelessResourceNotFoundException", ApiIotwirelessResourceNotFoundException>
      | Declared<"apiIotwirelessThrottlingException", ApiIotwirelessThrottlingException>
      | Declared<"apiIotwirelessValidationException", ApiIotwirelessValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<PutResourceLogLevelError> = [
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

  export class ResetAllResourceLogLevelsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"apiIotwirelessInternalServerException", ApiIotwirelessInternalServerException>
      | Declared<"apiIotwirelessResourceNotFoundException", ApiIotwirelessResourceNotFoundException>
      | Declared<"apiIotwirelessThrottlingException", ApiIotwirelessThrottlingException>
      | Declared<"apiIotwirelessValidationException", ApiIotwirelessValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ResetAllResourceLogLevelsError> = [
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

  export type ResetResourceLogLevelRequest = {
    resourceIdentifier: string;
    /** The type of resource, which can be WirelessDevice, WirelessGateway, or FuotaTask. */
    resourceType: string;
  };

  export class ResetResourceLogLevelError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"apiIotwirelessInternalServerException", ApiIotwirelessInternalServerException>
      | Declared<"apiIotwirelessResourceNotFoundException", ApiIotwirelessResourceNotFoundException>
      | Declared<"apiIotwirelessThrottlingException", ApiIotwirelessThrottlingException>
      | Declared<"apiIotwirelessValidationException", ApiIotwirelessValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ResetResourceLogLevelError> = [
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

  export type UpdateLogLevelsByResourceTypesRequest = {
    body?: GetLogLevelsByResourceTypesResponse;
  };

  export class UpdateLogLevelsByResourceTypesError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"apiIotwirelessConflictException", ApiIotwirelessConflictException>
      | Declared<"apiIotwirelessInternalServerException", ApiIotwirelessInternalServerException>
      | Declared<"apiIotwirelessResourceNotFoundException", ApiIotwirelessResourceNotFoundException>
      | Declared<"apiIotwirelessThrottlingException", ApiIotwirelessThrottlingException>
      | Declared<"apiIotwirelessValidationException", ApiIotwirelessValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateLogLevelsByResourceTypesError> = [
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
