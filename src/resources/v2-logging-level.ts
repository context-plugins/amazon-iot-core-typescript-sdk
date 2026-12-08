import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import { internalExceptionSchema, type InternalException } from "../models/internal-exception.js";
import {
  invalidRequestExceptionSchema,
  type InvalidRequestException,
} from "../models/invalid-request-exception.js";
import {
  limitExceededExceptionSchema,
  type LimitExceededException,
} from "../models/limit-exceeded-exception.js";
import {
  listV2LoggingLevelsResponseSchema,
  type ListV2LoggingLevelsResponse,
} from "../models/list-v2-logging-levels-response.js";
import {
  notConfiguredExceptionSchema,
  type NotConfiguredException,
} from "../models/not-configured-exception.js";
import {
  serviceUnavailableExceptionSchema,
  type ServiceUnavailableException,
} from "../models/service-unavailable-exception.js";
import {
  targetTypeVariantQipmwbSchema,
  type TargetTypeVariantQipmwb,
} from "../models/target-type-variant-qipmwb.js";
import {
  v2LoggingLevelRequestSchema,
  type V2LoggingLevelRequest,
} from "../models/v2-logging-level-request.js";
import type { Servers } from "../servers.js";

export class V2LoggingLevel {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Delete V2Logging Level
   *
   * @remarks
   * Deletes a logging level. Requires permission to access the DeleteV2LoggingLevel action.
   *
   * @returns Success
   *
   * @throws {@link V2LoggingLevel.DeleteV2LoggingLevel2Error} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteV2LoggingLevel2(
    request: V2LoggingLevel.DeleteV2LoggingLevel2Request,
    options?: RequestOptions,
  ): ApiPromise<string, V2LoggingLevel.DeleteV2LoggingLevel2Error> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/v2LoggingLevel"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "targetType", value: request.targetType, schema: targetTypeVariantQipmwbSchema },
          { name: "targetName", value: request.targetName, schema: s.string() },
        ],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: V2LoggingLevel.DeleteV2LoggingLevel2Error,
      },
      options,
    );
  }

  /**
   * List V2Logging Levels
   *
   * @remarks
   * Lists logging levels. Requires permission to access the ListV2LoggingLevels action.
   *
   * @returns Success
   *
   * @throws {@link V2LoggingLevel.ListV2LoggingLevels2Error} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listV2LoggingLevels2(
    request: V2LoggingLevel.ListV2LoggingLevels2Request = {},
    options?: RequestOptions,
  ): ApiPromise<ListV2LoggingLevelsResponse, V2LoggingLevel.ListV2LoggingLevels2Error> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v2LoggingLevel"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          {
            name: "targetType",
            value: request.targetType,
            schema: s.optional(s.lazy(() => targetTypeVariantQipmwbSchema)),
          },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listV2LoggingLevelsResponseSchema },
        errorFactory: V2LoggingLevel.ListV2LoggingLevels2Error,
      },
      options,
    );
  }

  /**
   * Set V2Logging Level
   *
   * @remarks
   * Sets the logging level. Requires permission to access the SetV2LoggingLevel action.
   *
   * @returns Success
   *
   * @throws {@link V2LoggingLevel.SetV2LoggingLevel2Error} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  setV2LoggingLevel2(
    request: V2LoggingLevel.SetV2LoggingLevel2Request = {},
    options?: RequestOptions,
  ): ApiPromise<string, V2LoggingLevel.SetV2LoggingLevel2Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v2LoggingLevel"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => v2LoggingLevelRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: V2LoggingLevel.SetV2LoggingLevel2Error,
      },
      options,
    );
  }
}

export namespace V2LoggingLevel {
  export type DeleteV2LoggingLevel2Request = {
    /**
     * The type of resource for which you are configuring logging. Must be DEFAULT, THING_GROUP,
     * CLIENT_ID, SOURCE_IP, or PRINCIPAL_ID.
     */
    targetType: TargetTypeVariantQipmwb;
    /** The name of the resource for which you are configuring logging. */
    targetName: string;
  };

  export class DeleteV2LoggingLevel2Error extends ApiError {
    declare readonly payload:
      | Declared<"internalException", InternalException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteV2LoggingLevel2Error> = [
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

  export type ListV2LoggingLevels2Request = {
    /**
     * The type of resource for which you are configuring logging. Must be DEFAULT, THING_GROUP,
     * CLIENT_ID, SOURCE_IP, or PRINCIPAL_ID.
     */
    targetType?: TargetTypeVariantQipmwb;
    /**
     * To retrieve the next set of results, the nextToken value from a previous response; otherwise
     * null to receive the first set of results.
     */
    nextToken?: string;
    /** The maximum number of results to return at one time. */
    maxResults?: number;
  };

  export class ListV2LoggingLevels2Error extends ApiError {
    declare readonly payload:
      | Declared<"internalException", InternalException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"notConfiguredException", NotConfiguredException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListV2LoggingLevels2Error> = [
      { on: 500, kind: "internalException", decode: { kind: "json", schema: internalExceptionSchema } },
      {
        on: 400,
        kind: "invalidRequestException",
        decode: { kind: "json", schema: invalidRequestExceptionSchema },
      },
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

  export type SetV2LoggingLevel2Request = {
    body?: V2LoggingLevelRequest;
  };

  export class SetV2LoggingLevel2Error extends ApiError {
    declare readonly payload:
      | Declared<"internalException", InternalException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"limitExceededException", LimitExceededException>
      | Declared<"notConfiguredException", NotConfiguredException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Undeclared;

    static readonly errors: ErrorDecoders<SetV2LoggingLevel2Error> = [
      { on: 500, kind: "internalException", decode: { kind: "json", schema: internalExceptionSchema } },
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
}
