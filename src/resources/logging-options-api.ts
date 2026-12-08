import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  getLoggingOptionsResponseSchema,
  type GetLoggingOptionsResponse,
} from "../models/get-logging-options-response.js";
import { internalExceptionSchema, type InternalException } from "../models/internal-exception.js";
import {
  invalidRequestExceptionSchema,
  type InvalidRequestException,
} from "../models/invalid-request-exception.js";
import {
  loggingOptionsPayloadSchema,
  type LoggingOptionsPayload,
} from "../models/logging-options-payload.js";
import {
  serviceUnavailableExceptionSchema,
  type ServiceUnavailableException,
} from "../models/service-unavailable-exception.js";
import type { Servers } from "../servers.js";

export class LoggingOptionsApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Get Logging Options
   *
   * @remarks
   * Gets the logging options. NOTE: use of this command is not recommended. Use GetV2LoggingOptions
   * instead. Requires permission to access the GetLoggingOptions action.
   *
   * @returns Success
   *
   * @throws {@link LoggingOptionsApi.GetLoggingOptionsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getLoggingOptions(
    options?: RequestOptions,
  ): ApiPromise<GetLoggingOptionsResponse, LoggingOptionsApi.GetLoggingOptionsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/loggingOptions"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getLoggingOptionsResponseSchema },
        errorFactory: LoggingOptionsApi.GetLoggingOptionsError,
      },
      options,
    );
  }

  /**
   * Set Logging Options
   *
   * @remarks
   * Sets the logging options. NOTE: use of this command is not recommended. Use SetV2LoggingOptions
   * instead. Requires permission to access the SetLoggingOptions action.
   *
   * @returns Success
   *
   * @throws {@link LoggingOptionsApi.SetLoggingOptionsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  setLoggingOptions(
    request: LoggingOptionsApi.SetLoggingOptionsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<string, LoggingOptionsApi.SetLoggingOptionsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/loggingOptions"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => loggingOptionsPayloadSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: LoggingOptionsApi.SetLoggingOptionsError,
      },
      options,
    );
  }
}

export namespace LoggingOptionsApi {
  export class GetLoggingOptionsError extends ApiError {
    declare readonly payload:
      | Declared<"internalException", InternalException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetLoggingOptionsError> = [
      { on: 500, kind: "internalException", decode: { kind: "json", schema: internalExceptionSchema } },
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
    ];
  }

  export type SetLoggingOptionsRequest = {
    body?: LoggingOptionsPayload;
  };

  export class SetLoggingOptionsError extends ApiError {
    declare readonly payload:
      | Declared<"internalException", InternalException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Undeclared;

    static readonly errors: ErrorDecoders<SetLoggingOptionsError> = [
      { on: 500, kind: "internalException", decode: { kind: "json", schema: internalExceptionSchema } },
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
    ];
  }
}
