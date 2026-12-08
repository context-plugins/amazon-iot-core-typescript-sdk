import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  createDimensionResponseSchema,
  type CreateDimensionResponse,
} from "../models/create-dimension-response.js";
import {
  describeDimensionResponseSchema,
  type DescribeDimensionResponse,
} from "../models/describe-dimension-response.js";
import {
  dimensionsRequestUpdateDimensionSchema,
  type DimensionsRequestUpdateDimension,
} from "../models/dimensions-request-update-dimension.js";
import { dimensionsRequestSchema, type DimensionsRequest } from "../models/dimensions-request.js";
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
  listDimensionsResponseSchema,
  type ListDimensionsResponse,
} from "../models/list-dimensions-response.js";
import {
  resourceAlreadyExistsExceptionSchema,
  type ResourceAlreadyExistsException,
} from "../models/resource-already-exists-exception.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import {
  updateDimensionResponseSchema,
  type UpdateDimensionResponse,
} from "../models/update-dimension-response.js";
import type { Servers } from "../servers.js";

export class Dimensions {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Dimension
   *
   * @remarks
   * The IoT Device Defender detect feature will no longer be available to new customers starting
   * August 31, 2026. If you would like to use the detect feature, sign up prior to August 31, 2026.
   * To learn about alternatives to IoT Device Defender detect, see IoT Device Defender detect
   * feature availability change in the IoT Device Defender Developer Guide. There is no change to
   * IoT Device Defender audit availability. Create a dimension that you can use to limit the scope
   * of a metric used in a security profile for IoT Device Defender. For example, using a
   * TOPIC_FILTER dimension, you can narrow down the scope of the metric only to MQTT topics whose
   * name match the pattern specified in the dimension. Requires permission to access the
   * CreateDimension action.
   *
   * @returns Success
   *
   * @throws {@link Dimensions.CreateDimensionError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createDimension(
    request: Dimensions.CreateDimensionRequest,
    options?: RequestOptions,
  ): ApiPromise<CreateDimensionResponse, Dimensions.CreateDimensionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/dimensions/{name}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "name", value: request.name, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => dimensionsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createDimensionResponseSchema },
        errorFactory: Dimensions.CreateDimensionError,
      },
      options,
    );
  }

  /**
   * Delete Dimension
   *
   * @remarks
   * The IoT Device Defender detect feature will no longer be available to new customers starting
   * August 31, 2026. If you would like to use the detect feature, sign up prior to August 31, 2026.
   * To learn about alternatives to IoT Device Defender detect, see IoT Device Defender detect
   * feature availability change in the IoT Device Defender Developer Guide. There is no change to
   * IoT Device Defender audit availability. Removes the specified dimension from your Amazon Web
   * Services accounts. Requires permission to access the DeleteDimension action.
   *
   * @returns Success
   *
   * @throws {@link Dimensions.DeleteDimensionError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteDimension(
    request: Dimensions.DeleteDimensionRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Dimensions.DeleteDimensionError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/dimensions/{name}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "name", value: request.name, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Dimensions.DeleteDimensionError,
      },
      options,
    );
  }

  /**
   * Describe Dimension
   *
   * @remarks
   * The IoT Device Defender detect feature will no longer be available to new customers starting
   * August 31, 2026. If you would like to use the detect feature, sign up prior to August 31, 2026.
   * To learn about alternatives to IoT Device Defender detect, see IoT Device Defender detect
   * feature availability change in the IoT Device Defender Developer Guide. There is no change to
   * IoT Device Defender audit availability. Provides details about a dimension that is defined in
   * your Amazon Web Services accounts. Requires permission to access the DescribeDimension action.
   *
   * @returns Success
   *
   * @throws {@link Dimensions.DescribeDimensionError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeDimension(
    request: Dimensions.DescribeDimensionRequest,
    options?: RequestOptions,
  ): ApiPromise<DescribeDimensionResponse, Dimensions.DescribeDimensionError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/dimensions/{name}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "name", value: request.name, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: describeDimensionResponseSchema },
        errorFactory: Dimensions.DescribeDimensionError,
      },
      options,
    );
  }

  /**
   * List Dimensions
   *
   * @remarks
   * The IoT Device Defender detect feature will no longer be available to new customers starting
   * August 31, 2026. If you would like to use the detect feature, sign up prior to August 31, 2026.
   * To learn about alternatives to IoT Device Defender detect, see IoT Device Defender detect
   * feature availability change in the IoT Device Defender Developer Guide. There is no change to
   * IoT Device Defender audit availability. List the set of dimensions that are defined for your
   * Amazon Web Services accounts. Requires permission to access the ListDimensions action.
   *
   * @returns Success
   *
   * @throws {@link Dimensions.ListDimensionsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listDimensions(
    request: Dimensions.ListDimensionsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListDimensionsResponse, Dimensions.ListDimensionsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/dimensions"),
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
        success: { kind: "json", schema: listDimensionsResponseSchema },
        errorFactory: Dimensions.ListDimensionsError,
      },
      options,
    );
  }

  /**
   * Update Dimension
   *
   * @remarks
   * The IoT Device Defender detect feature will no longer be available to new customers starting
   * August 31, 2026. If you would like to use the detect feature, sign up prior to August 31, 2026.
   * To learn about alternatives to IoT Device Defender detect, see IoT Device Defender detect
   * feature availability change in the IoT Device Defender Developer Guide. There is no change to
   * IoT Device Defender audit availability. Updates the definition for a dimension. You cannot
   * change the type of a dimension after it is created (you can delete it and recreate it).
   * Requires permission to access the UpdateDimension action.
   *
   * @returns Success
   *
   * @throws {@link Dimensions.UpdateDimensionError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateDimension(
    request: Dimensions.UpdateDimensionRequest,
    options?: RequestOptions,
  ): ApiPromise<UpdateDimensionResponse, Dimensions.UpdateDimensionError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default("/dimensions/{name}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "name", value: request.name, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => dimensionsRequestUpdateDimensionSchema)),
        },
      },
      {
        success: { kind: "json", schema: updateDimensionResponseSchema },
        errorFactory: Dimensions.UpdateDimensionError,
      },
      options,
    );
  }
}

export namespace Dimensions {
  export type CreateDimensionRequest = {
    /**
     * A unique identifier for the dimension. Choose something that describes the type and value to
     * make it easy to remember what it does.
     */
    name: string;
    body?: DimensionsRequest;
  };

  export class CreateDimensionError extends ApiError {
    declare readonly payload:
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"limitExceededException", LimitExceededException>
      | Declared<"resourceAlreadyExistsException", ResourceAlreadyExistsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateDimensionError> = [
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
    ];
  }

  export type DeleteDimensionRequest = {
    /** The unique identifier for the dimension that you want to delete. */
    name: string;
  };

  export class DeleteDimensionError extends ApiError {
    declare readonly payload:
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteDimensionError> = [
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
    ];
  }

  export type DescribeDimensionRequest = {
    /** The unique identifier for the dimension. */
    name: string;
  };

  export class DescribeDimensionError extends ApiError {
    declare readonly payload:
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeDimensionError> = [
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

  export type ListDimensionsRequest = {
    /** The token for the next set of results. */
    nextToken?: string;
    /** The maximum number of results to retrieve at one time. */
    maxResults?: number;
  };

  export class ListDimensionsError extends ApiError {
    declare readonly payload:
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListDimensionsError> = [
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
    ];
  }

  export type UpdateDimensionRequest = {
    /**
     * A unique identifier for the dimension. Choose something that describes the type and value to
     * make it easy to remember what it does.
     */
    name: string;
    body?: DimensionsRequestUpdateDimension;
  };

  export class UpdateDimensionError extends ApiError {
    declare readonly payload:
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateDimensionError> = [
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
