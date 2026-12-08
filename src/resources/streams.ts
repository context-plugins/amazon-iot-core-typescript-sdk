import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import { createStreamResponseSchema, type CreateStreamResponse } from "../models/create-stream-response.js";
import {
  deleteConflictExceptionSchema,
  type DeleteConflictException,
} from "../models/delete-conflict-exception.js";
import {
  describeStreamResponseSchema,
  type DescribeStreamResponse,
} from "../models/describe-stream-response.js";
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
import { listStreamsResponseSchema, type ListStreamsResponse } from "../models/list-streams-response.js";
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
  streamsRequestUpdateStreamSchema,
  type StreamsRequestUpdateStream,
} from "../models/streams-request-update-stream.js";
import { streamsRequestSchema, type StreamsRequest } from "../models/streams-request.js";
import { unauthorizedExceptionSchema, type UnauthorizedException } from "../models/unauthorized-exception.js";
import { updateStreamResponseSchema, type UpdateStreamResponse } from "../models/update-stream-response.js";
import type { Servers } from "../servers.js";

export class Streams {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Stream
   *
   * @remarks
   * Creates a stream for delivering one or more large files in chunks over MQTT. A stream
   * transports data bytes in chunks or blocks packaged as MQTT messages from a source like S3. You
   * can have one or more files associated with a stream. Requires permission to access the
   * CreateStream action.
   *
   * @returns Success
   *
   * @throws {@link Streams.CreateStreamError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createStream(
    request: Streams.CreateStreamRequest,
    options?: RequestOptions,
  ): ApiPromise<CreateStreamResponse, Streams.CreateStreamError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/streams/{streamId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "streamId", value: request.streamId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: s.optional(s.lazy(() => streamsRequestSchema)) },
      },
      {
        success: { kind: "json", schema: createStreamResponseSchema },
        errorFactory: Streams.CreateStreamError,
      },
      options,
    );
  }

  /**
   * Delete Stream
   *
   * @remarks
   * Deletes a stream. Requires permission to access the DeleteStream action.
   *
   * @returns Success
   *
   * @throws {@link Streams.DeleteStreamError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteStream(
    request: Streams.DeleteStreamRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Streams.DeleteStreamError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/streams/{streamId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "streamId", value: request.streamId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Streams.DeleteStreamError,
      },
      options,
    );
  }

  /**
   * Describe Stream
   *
   * @remarks
   * Gets information about a stream. Requires permission to access the DescribeStream action.
   *
   * @returns Success
   *
   * @throws {@link Streams.DescribeStreamError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeStream(
    request: Streams.DescribeStreamRequest,
    options?: RequestOptions,
  ): ApiPromise<DescribeStreamResponse, Streams.DescribeStreamError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/streams/{streamId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "streamId", value: request.streamId, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: describeStreamResponseSchema },
        errorFactory: Streams.DescribeStreamError,
      },
      options,
    );
  }

  /**
   * List Streams
   *
   * @remarks
   * Lists all of the streams in your Amazon Web Services account. Requires permission to access the
   * ListStreams action.
   *
   * @returns Success
   *
   * @throws {@link Streams.ListStreamsError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listStreams(
    request: Streams.ListStreamsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListStreamsResponse, Streams.ListStreamsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/streams"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "isAscendingOrder", value: request.isAscendingOrder, schema: s.optional(s.boolean()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listStreamsResponseSchema },
        errorFactory: Streams.ListStreamsError,
      },
      options,
    );
  }

  /**
   * Update Stream
   *
   * @remarks
   * Updates an existing stream. The stream version will be incremented by one. Requires permission
   * to access the UpdateStream action.
   *
   * @returns Success
   *
   * @throws {@link Streams.UpdateStreamError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateStream(
    request: Streams.UpdateStreamRequest,
    options?: RequestOptions,
  ): ApiPromise<UpdateStreamResponse, Streams.UpdateStreamError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/streams/{streamId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "streamId", value: request.streamId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => streamsRequestUpdateStreamSchema)),
        },
      },
      {
        success: { kind: "json", schema: updateStreamResponseSchema },
        errorFactory: Streams.UpdateStreamError,
      },
      options,
    );
  }
}

export namespace Streams {
  export type CreateStreamRequest = {
    /** The stream ID. */
    streamId: string;
    body?: StreamsRequest;
  };

  export class CreateStreamError extends ApiError {
    declare readonly payload:
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"limitExceededException", LimitExceededException>
      | Declared<"resourceAlreadyExistsException", ResourceAlreadyExistsException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateStreamError> = [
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

  export type DeleteStreamRequest = {
    /** The stream ID. */
    streamId: string;
  };

  export class DeleteStreamError extends ApiError {
    declare readonly payload:
      | Declared<"deleteConflictException", DeleteConflictException>
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteStreamError> = [
      {
        on: 409,
        kind: "deleteConflictException",
        decode: { kind: "json", schema: deleteConflictExceptionSchema },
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

  export type DescribeStreamRequest = {
    /** The stream ID. */
    streamId: string;
  };

  export class DescribeStreamError extends ApiError {
    declare readonly payload:
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeStreamError> = [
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

  export type ListStreamsRequest = {
    /** The maximum number of results to return at a time. */
    maxResults?: number;
    /** A token used to get the next set of results. */
    nextToken?: string;
    /** Set to true to return the list of streams in ascending order. */
    isAscendingOrder?: boolean;
  };

  export class ListStreamsError extends ApiError {
    declare readonly payload:
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListStreamsError> = [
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

  export type UpdateStreamRequest = {
    /** The stream ID. */
    streamId: string;
    body?: StreamsRequestUpdateStream;
  };

  export class UpdateStreamError extends ApiError {
    declare readonly payload:
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"limitExceededException", LimitExceededException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateStreamError> = [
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
