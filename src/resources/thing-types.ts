import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  createThingTypeResponseSchema,
  type CreateThingTypeResponse,
} from "../models/create-thing-type-response.js";
import {
  describeThingTypeResponseSchema,
  type DescribeThingTypeResponse,
} from "../models/describe-thing-type-response.js";
import {
  internalFailureExceptionSchema,
  type InternalFailureException,
} from "../models/internal-failure-exception.js";
import {
  invalidRequestExceptionSchema,
  type InvalidRequestException,
} from "../models/invalid-request-exception.js";
import {
  listThingTypesResponseSchema,
  type ListThingTypesResponse,
} from "../models/list-thing-types-response.js";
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
import {
  thingTypesDeprecateRequestSchema,
  type ThingTypesDeprecateRequest,
} from "../models/thing-types-deprecate-request.js";
import {
  thingTypesRequestUpdateThingTypeSchema,
  type ThingTypesRequestUpdateThingType,
} from "../models/thing-types-request-update-thing-type.js";
import { thingTypesRequestSchema, type ThingTypesRequest } from "../models/thing-types-request.js";
import { unauthorizedExceptionSchema, type UnauthorizedException } from "../models/unauthorized-exception.js";
import type { Servers } from "../servers.js";

export class ThingTypes {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Thing Type
   *
   * @remarks
   * Creates a new thing type. If this call is made multiple times using the same thing type name
   * and configuration, the call will succeed. If this call is made with the same thing type name
   * but different configuration a ResourceAlreadyExistsException is thrown. Requires permission to
   * access the CreateThingType action.
   *
   * @returns Success
   *
   * @throws {@link ThingTypes.CreateThingTypeError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createThingType(
    request: ThingTypes.CreateThingTypeRequest,
    options?: RequestOptions,
  ): ApiPromise<CreateThingTypeResponse, ThingTypes.CreateThingTypeError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/thing-types/{thingTypeName}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "thingTypeName", value: request.thingTypeName, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => thingTypesRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createThingTypeResponseSchema },
        errorFactory: ThingTypes.CreateThingTypeError,
      },
      options,
    );
  }

  /**
   * Delete Thing Type
   *
   * @remarks
   * Deletes the specified thing type. You cannot delete a thing type if it has things associated
   * with it. To delete a thing type, first mark it as deprecated by calling DeprecateThingType,
   * then remove any associated things by calling UpdateThing to change the thing type on any
   * associated thing, and finally use DeleteThingType to delete the thing type. Requires permission
   * to access the DeleteThingType action.
   *
   * @returns Success
   *
   * @throws {@link ThingTypes.DeleteThingTypeError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteThingType(
    request: ThingTypes.DeleteThingTypeRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, ThingTypes.DeleteThingTypeError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/thing-types/{thingTypeName}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "thingTypeName", value: request.thingTypeName, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: ThingTypes.DeleteThingTypeError,
      },
      options,
    );
  }

  /**
   * Deprecate Thing Type
   *
   * @remarks
   * Deprecates a thing type. You can not associate new things with deprecated thing type. Requires
   * permission to access the DeprecateThingType action.
   *
   * @returns Success
   *
   * @throws {@link ThingTypes.DeprecateThingTypeError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deprecateThingType(
    request: ThingTypes.DeprecateThingTypeRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, ThingTypes.DeprecateThingTypeError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/thing-types/{thingTypeName}/deprecate"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "thingTypeName", value: request.thingTypeName, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => thingTypesDeprecateRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: ThingTypes.DeprecateThingTypeError,
      },
      options,
    );
  }

  /**
   * Describe Thing Type
   *
   * @remarks
   * Gets information about the specified thing type. Requires permission to access the
   * DescribeThingType action.
   *
   * @returns Success
   *
   * @throws {@link ThingTypes.DescribeThingTypeError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeThingType(
    request: ThingTypes.DescribeThingTypeRequest,
    options?: RequestOptions,
  ): ApiPromise<DescribeThingTypeResponse, ThingTypes.DescribeThingTypeError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/thing-types/{thingTypeName}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "thingTypeName", value: request.thingTypeName, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: describeThingTypeResponseSchema },
        errorFactory: ThingTypes.DescribeThingTypeError,
      },
      options,
    );
  }

  /**
   * List Thing Types
   *
   * @remarks
   * Lists the existing thing types. Requires permission to access the ListThingTypes action.
   *
   * @returns Success
   *
   * @throws {@link ThingTypes.ListThingTypesError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listThingTypes(
    request: ThingTypes.ListThingTypesRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListThingTypesResponse, ThingTypes.ListThingTypesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/thing-types"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "thingTypeName", value: request.thingTypeName, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listThingTypesResponseSchema },
        errorFactory: ThingTypes.ListThingTypesError,
      },
      options,
    );
  }

  /**
   * Update Thing Type
   *
   * @remarks
   * Updates a thing type.
   *
   * @returns Success
   *
   * @throws {@link ThingTypes.UpdateThingTypeError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateThingType(
    request: ThingTypes.UpdateThingTypeRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, ThingTypes.UpdateThingTypeError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default("/thing-types/{thingTypeName}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "thingTypeName", value: request.thingTypeName, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => thingTypesRequestUpdateThingTypeSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: ThingTypes.UpdateThingTypeError,
      },
      options,
    );
  }
}

export namespace ThingTypes {
  export type CreateThingTypeRequest = {
    /** The name of the thing type. */
    thingTypeName: string;
    body?: ThingTypesRequest;
  };

  export class CreateThingTypeError extends ApiError {
    declare readonly payload:
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceAlreadyExistsException", ResourceAlreadyExistsException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateThingTypeError> = [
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

  export type DeleteThingTypeRequest = {
    /** The name of the thing type. */
    thingTypeName: string;
  };

  export class DeleteThingTypeError extends ApiError {
    declare readonly payload:
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteThingTypeError> = [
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

  export type DeprecateThingTypeRequest = {
    /** The name of the thing type to deprecate. */
    thingTypeName: string;
    body?: ThingTypesDeprecateRequest;
  };

  export class DeprecateThingTypeError extends ApiError {
    declare readonly payload:
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeprecateThingTypeError> = [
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

  export type DescribeThingTypeRequest = {
    /** The name of the thing type. */
    thingTypeName: string;
  };

  export class DescribeThingTypeError extends ApiError {
    declare readonly payload:
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeThingTypeError> = [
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

  export type ListThingTypesRequest = {
    /**
     * To retrieve the next set of results, the nextToken value from a previous response; otherwise
     * null to receive the first set of results.
     */
    nextToken?: string;
    /** The maximum number of results to return in this operation. */
    maxResults?: number;
    /** The name of the thing type. */
    thingTypeName?: string;
  };

  export class ListThingTypesError extends ApiError {
    declare readonly payload:
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListThingTypesError> = [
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

  export type UpdateThingTypeRequest = {
    /** The name of a thing type. */
    thingTypeName: string;
    body?: ThingTypesRequestUpdateThingType;
  };

  export class UpdateThingTypeError extends ApiError {
    declare readonly payload:
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateThingTypeError> = [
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
}
