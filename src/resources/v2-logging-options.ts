import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  getV2LoggingOptionsResponseSchema,
  type GetV2LoggingOptionsResponse,
} from "../models/get-v2-logging-options-response.js";
import { internalExceptionSchema, type InternalException } from "../models/internal-exception.js";
import {
  invalidRequestExceptionSchema,
  type InvalidRequestException,
} from "../models/invalid-request-exception.js";
import {
  notConfiguredExceptionSchema,
  type NotConfiguredException,
} from "../models/not-configured-exception.js";
import {
  serviceUnavailableExceptionSchema,
  type ServiceUnavailableException,
} from "../models/service-unavailable-exception.js";
import {
  v2LoggingOptionsRequestSchema,
  type V2LoggingOptionsRequest,
} from "../models/v2-logging-options-request.js";
import type { Servers } from "../servers.js";

export class V2LoggingOptions {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Get V2Logging Options
   *
   * @remarks
   * Gets the fine grained logging options. Requires permission to access the GetV2LoggingOptions
   * action.
   *
   * @returns Success
   *
   * @throws {@link V2LoggingOptions.GetV2LoggingOptions2Error} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getV2LoggingOptions2(
    request: V2LoggingOptions.GetV2LoggingOptions2Request = {},
    options?: RequestOptions,
  ): ApiPromise<GetV2LoggingOptionsResponse, V2LoggingOptions.GetV2LoggingOptions2Error> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v2LoggingOptions"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [{ name: "verbose", value: request.verbose, schema: s.optional(s.boolean()) }],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getV2LoggingOptionsResponseSchema },
        errorFactory: V2LoggingOptions.GetV2LoggingOptions2Error,
      },
      options,
    );
  }

  /**
   * Set V2Logging Options
   *
   * @remarks
   * Sets the logging options for the V2 logging service. Requires permission to access the
   * SetV2LoggingOptions action.
   *
   * @returns Success
   *
   * @throws {@link V2LoggingOptions.SetV2LoggingOptions2Error} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  setV2LoggingOptions2(
    request: V2LoggingOptions.SetV2LoggingOptions2Request = {},
    options?: RequestOptions,
  ): ApiPromise<string, V2LoggingOptions.SetV2LoggingOptions2Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v2LoggingOptions"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => v2LoggingOptionsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: V2LoggingOptions.SetV2LoggingOptions2Error,
      },
      options,
    );
  }
}

export namespace V2LoggingOptions {
  export type GetV2LoggingOptions2Request = {
    /**
     * The flag is used to get all the event types and their respective configuration that
     * event-based logging supports.
     */
    verbose?: boolean;
  };

  export class GetV2LoggingOptions2Error extends ApiError {
    declare readonly payload:
      | Declared<"internalException", InternalException>
      | Declared<"notConfiguredException", NotConfiguredException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetV2LoggingOptions2Error> = [
      { on: 500, kind: "internalException", decode: { kind: "json", schema: internalExceptionSchema } },
      {
        on: 404,
        kind: "notConfiguredException",
        decode: { kind: "json", schema: notConfiguredExceptionSchema },
      },
      {
        on: 503,
        kind: "serviceUnavailableException",
        decode: { kind: "json", schema: serviceUnavailableExceptionSchema },
      },
    ];
  }

  export type SetV2LoggingOptions2Request = {
    body?: V2LoggingOptionsRequest;
  };

  export class SetV2LoggingOptions2Error extends ApiError {
    declare readonly payload:
      | Declared<"internalException", InternalException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Undeclared;

    static readonly errors: ErrorDecoders<SetV2LoggingOptions2Error> = [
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
