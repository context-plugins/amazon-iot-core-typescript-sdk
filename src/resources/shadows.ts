import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  dataAtsIotConflictExceptionSchema,
  type DataAtsIotConflictException,
} from "../models/data-ats-iot-conflict-exception.js";
import {
  deleteThingShadowResponseSchema,
  type DeleteThingShadowResponse,
} from "../models/delete-thing-shadow-response.js";
import {
  getThingShadowResponseSchema,
  type GetThingShadowResponse,
} from "../models/get-thing-shadow-response.js";
import {
  internalFailureExceptionSchema,
  type InternalFailureException,
} from "../models/internal-failure-exception.js";
import {
  invalidRequestExceptionSchema,
  type InvalidRequestException,
} from "../models/invalid-request-exception.js";
import {
  methodNotAllowedExceptionSchema,
  type MethodNotAllowedException,
} from "../models/method-not-allowed-exception.js";
import {
  requestEntityTooLargeExceptionSchema,
  type RequestEntityTooLargeException,
} from "../models/request-entity-too-large-exception.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import {
  serviceUnavailableExceptionSchema,
  type ServiceUnavailableException,
} from "../models/service-unavailable-exception.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import { unauthorizedExceptionSchema, type UnauthorizedException } from "../models/unauthorized-exception.js";
import {
  unsupportedDocumentEncodingExceptionSchema,
  type UnsupportedDocumentEncodingException,
} from "../models/unsupported-document-encoding-exception.js";
import {
  updateThingShadowResponseSchema,
  type UpdateThingShadowResponse,
} from "../models/update-thing-shadow-response.js";
import type { Servers } from "../servers.js";

export class Shadows {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Delete Thing Shadow
   *
   * @remarks
   * Deletes the shadow for the specified thing. Requires permission to access the DeleteThingShadow
   * action. For more information, see DeleteThingShadow in the IoT Developer Guide.
   *
   * @returns Success
   *
   * @throws {@link Shadows.DeleteThingShadowError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteThingShadow(
    request: Shadows.DeleteThingShadowRequest,
    options?: RequestOptions,
  ): ApiPromise<DeleteThingShadowResponse, Shadows.DeleteThingShadowError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.quaternary("/things/{thingName}/shadow"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "thingName", value: request.thingName, schema: s.string() }],
        query: [{ name: "name", value: request.name, schema: s.optional(s.string()) }],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: deleteThingShadowResponseSchema },
        errorFactory: Shadows.DeleteThingShadowError,
      },
      options,
    );
  }

  /**
   * Get Thing Shadow
   *
   * @remarks
   * Gets the shadow for the specified thing. Requires permission to access the GetThingShadow
   * action. For more information, see GetThingShadow in the IoT Developer Guide.
   *
   * @returns Success
   *
   * @throws {@link Shadows.GetThingShadowError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getThingShadow(
    request: Shadows.GetThingShadowRequest,
    options?: RequestOptions,
  ): ApiPromise<GetThingShadowResponse, Shadows.GetThingShadowError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.quaternary("/things/{thingName}/shadow"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "thingName", value: request.thingName, schema: s.string() }],
        query: [{ name: "name", value: request.name, schema: s.optional(s.string()) }],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getThingShadowResponseSchema },
        errorFactory: Shadows.GetThingShadowError,
      },
      options,
    );
  }

  /**
   * Update Thing Shadow
   *
   * @remarks
   * Updates the shadow for the specified thing. Requires permission to access the UpdateThingShadow
   * action. For more information, see UpdateThingShadow in the IoT Developer Guide.
   *
   * @returns Success
   *
   * @throws {@link Shadows.UpdateThingShadowError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateThingShadow(
    request: Shadows.UpdateThingShadowRequest,
    options?: RequestOptions,
  ): ApiPromise<UpdateThingShadowResponse, Shadows.UpdateThingShadowError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.quaternary("/things/{thingName}/shadow"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "thingName", value: request.thingName, schema: s.string() }],
        query: [{ name: "name", value: request.name, schema: s.optional(s.string()) }],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: s.optional(s.string()) },
      },
      {
        success: { kind: "json", schema: updateThingShadowResponseSchema },
        errorFactory: Shadows.UpdateThingShadowError,
      },
      options,
    );
  }
}

export namespace Shadows {
  export type DeleteThingShadowRequest = {
    /** The name of the thing. */
    thingName: string;
    /** The name of the shadow. */
    name?: string;
  };

  export class DeleteThingShadowError extends ApiError {
    declare readonly payload:
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"methodNotAllowedException", MethodNotAllowedException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Declared<"unsupportedDocumentEncodingException", UnsupportedDocumentEncodingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteThingShadowError> = [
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
        on: 405,
        kind: "methodNotAllowedException",
        decode: { kind: "json", schema: methodNotAllowedExceptionSchema },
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
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      {
        on: 401,
        kind: "unauthorizedException",
        decode: { kind: "json", schema: unauthorizedExceptionSchema },
      },
      {
        on: 415,
        kind: "unsupportedDocumentEncodingException",
        decode: { kind: "json", schema: unsupportedDocumentEncodingExceptionSchema },
      },
    ];
  }

  export type GetThingShadowRequest = {
    /** The name of the thing. */
    thingName: string;
    /** The name of the shadow. */
    name?: string;
  };

  export class GetThingShadowError extends ApiError {
    declare readonly payload:
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"methodNotAllowedException", MethodNotAllowedException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Declared<"unsupportedDocumentEncodingException", UnsupportedDocumentEncodingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetThingShadowError> = [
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
        on: 405,
        kind: "methodNotAllowedException",
        decode: { kind: "json", schema: methodNotAllowedExceptionSchema },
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
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      {
        on: 401,
        kind: "unauthorizedException",
        decode: { kind: "json", schema: unauthorizedExceptionSchema },
      },
      {
        on: 415,
        kind: "unsupportedDocumentEncodingException",
        decode: { kind: "json", schema: unsupportedDocumentEncodingExceptionSchema },
      },
    ];
  }

  export type UpdateThingShadowRequest = {
    /** The name of the thing. */
    thingName: string;
    /** The name of the shadow. */
    name?: string;
    body?: string;
  };

  export class UpdateThingShadowError extends ApiError {
    declare readonly payload:
      | Declared<"dataAtsIotConflictException", DataAtsIotConflictException>
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"methodNotAllowedException", MethodNotAllowedException>
      | Declared<"requestEntityTooLargeException", RequestEntityTooLargeException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Declared<"unsupportedDocumentEncodingException", UnsupportedDocumentEncodingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateThingShadowError> = [
      {
        on: 409,
        kind: "dataAtsIotConflictException",
        decode: { kind: "json", schema: dataAtsIotConflictExceptionSchema },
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
        on: 405,
        kind: "methodNotAllowedException",
        decode: { kind: "json", schema: methodNotAllowedExceptionSchema },
      },
      {
        on: 413,
        kind: "requestEntityTooLargeException",
        decode: { kind: "json", schema: requestEntityTooLargeExceptionSchema },
      },
      {
        on: 503,
        kind: "serviceUnavailableException",
        decode: { kind: "json", schema: serviceUnavailableExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      {
        on: 401,
        kind: "unauthorizedException",
        decode: { kind: "json", schema: unauthorizedExceptionSchema },
      },
      {
        on: 415,
        kind: "unsupportedDocumentEncodingException",
        decode: { kind: "json", schema: unsupportedDocumentEncodingExceptionSchema },
      },
    ];
  }
}
