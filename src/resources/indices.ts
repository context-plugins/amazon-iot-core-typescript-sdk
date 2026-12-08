import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  describeIndexResponseSchema,
  type DescribeIndexResponse,
} from "../models/describe-index-response.js";
import {
  getBucketsAggregationResponseSchema,
  type GetBucketsAggregationResponse,
} from "../models/get-buckets-aggregation-response.js";
import {
  getCardinalityResponseSchema,
  type GetCardinalityResponse,
} from "../models/get-cardinality-response.js";
import {
  getPercentilesResponseSchema,
  type GetPercentilesResponse,
} from "../models/get-percentiles-response.js";
import {
  getStatisticsResponseSchema,
  type GetStatisticsResponse,
} from "../models/get-statistics-response.js";
import {
  indexNotReadyExceptionSchema,
  type IndexNotReadyException,
} from "../models/index-not-ready-exception.js";
import {
  indicesBucketsRequestSchema,
  type IndicesBucketsRequest,
} from "../models/indices-buckets-request.js";
import {
  indicesCardinalityRequestSchema,
  type IndicesCardinalityRequest,
} from "../models/indices-cardinality-request.js";
import {
  indicesPercentilesRequestSchema,
  type IndicesPercentilesRequest,
} from "../models/indices-percentiles-request.js";
import { indicesSearchRequestSchema, type IndicesSearchRequest } from "../models/indices-search-request.js";
import {
  indicesStatisticsRequestSchema,
  type IndicesStatisticsRequest,
} from "../models/indices-statistics-request.js";
import {
  internalFailureExceptionSchema,
  type InternalFailureException,
} from "../models/internal-failure-exception.js";
import {
  invalidRequestExceptionSchema,
  type InvalidRequestException,
} from "../models/invalid-request-exception.js";
import { listIndicesResponseSchema, type ListIndicesResponse } from "../models/list-indices-response.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import { searchIndexResponseSchema, type SearchIndexResponse } from "../models/search-index-response.js";
import {
  serviceUnavailableExceptionSchema,
  type ServiceUnavailableException,
} from "../models/service-unavailable-exception.js";
import { unauthorizedExceptionSchema, type UnauthorizedException } from "../models/unauthorized-exception.js";
import type { Servers } from "../servers.js";

export class Indices {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Describe Index
   *
   * @remarks
   * Describes a search index. Requires permission to access the DescribeIndex action.
   *
   * @returns Success
   *
   * @throws {@link Indices.DescribeIndexError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeIndex(
    request: Indices.DescribeIndexRequest,
    options?: RequestOptions,
  ): ApiPromise<DescribeIndexResponse, Indices.DescribeIndexError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/indices/{indexName}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "indexName", value: request.indexName, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: describeIndexResponseSchema },
        errorFactory: Indices.DescribeIndexError,
      },
      options,
    );
  }

  /**
   * Get Buckets Aggregation
   *
   * @remarks
   * Aggregates on indexed data with search queries pertaining to particular fields. Requires
   * permission to access the GetBucketsAggregation action.
   *
   * @returns Success
   *
   * @throws {@link Indices.GetBucketsAggregationError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getBucketsAggregation(
    request: Indices.GetBucketsAggregationRequest = {},
    options?: RequestOptions,
  ): ApiPromise<GetBucketsAggregationResponse, Indices.GetBucketsAggregationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/indices/buckets"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => indicesBucketsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: getBucketsAggregationResponseSchema },
        errorFactory: Indices.GetBucketsAggregationError,
      },
      options,
    );
  }

  /**
   * Get Cardinality
   *
   * @remarks
   * Returns the approximate count of unique values that match the query. Requires permission to
   * access the GetCardinality action.
   *
   * @returns Success
   *
   * @throws {@link Indices.GetCardinalityError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getCardinality(
    request: Indices.GetCardinalityRequest = {},
    options?: RequestOptions,
  ): ApiPromise<GetCardinalityResponse, Indices.GetCardinalityError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/indices/cardinality"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => indicesCardinalityRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: getCardinalityResponseSchema },
        errorFactory: Indices.GetCardinalityError,
      },
      options,
    );
  }

  /**
   * Get Percentiles
   *
   * @remarks
   * Groups the aggregated values that match the query into percentile groupings. The default
   * percentile groupings are: 1,5,25,50,75,95,99, although you can specify your own when you call
   * GetPercentiles. This function returns a value for each percentile group specified (or the
   * default percentile groupings). The percentile group "1" contains the aggregated field value
   * that occurs in approximately one percent of the values that match the query. The percentile
   * group "5" contains the aggregated field value that occurs in approximately five percent of the
   * values that match the query, and so on. The result is an approximation, the more values that
   * match the query, the more accurate the percentile values. Requires permission to access the
   * GetPercentiles action.
   *
   * @returns Success
   *
   * @throws {@link Indices.GetPercentilesError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getPercentiles(
    request: Indices.GetPercentilesRequest = {},
    options?: RequestOptions,
  ): ApiPromise<GetPercentilesResponse, Indices.GetPercentilesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/indices/percentiles"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => indicesPercentilesRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: getPercentilesResponseSchema },
        errorFactory: Indices.GetPercentilesError,
      },
      options,
    );
  }

  /**
   * Get Statistics
   *
   * @remarks
   * Returns the count, average, sum, minimum, maximum, sum of squares, variance, and standard
   * deviation for the specified aggregated field. If the aggregation field is of type String, only
   * the count statistic is returned. Requires permission to access the GetStatistics action.
   *
   * @returns Success
   *
   * @throws {@link Indices.GetStatisticsError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getStatistics(
    request: Indices.GetStatisticsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<GetStatisticsResponse, Indices.GetStatisticsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/indices/statistics"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => indicesStatisticsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: getStatisticsResponseSchema },
        errorFactory: Indices.GetStatisticsError,
      },
      options,
    );
  }

  /**
   * List Indices
   *
   * @remarks
   * Lists the search indices. Requires permission to access the ListIndices action.
   *
   * @returns Success
   *
   * @throws {@link Indices.ListIndicesError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listIndices(
    request: Indices.ListIndicesRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListIndicesResponse, Indices.ListIndicesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/indices"),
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
        success: { kind: "json", schema: listIndicesResponseSchema },
        errorFactory: Indices.ListIndicesError,
      },
      options,
    );
  }

  /**
   * Search Index
   *
   * @remarks
   * Searches the specified index. If a device has never connected to IoT Core or was disconnected
   * for more than 1 hour before fleet indexing's thingConnectivityIndexingMode was enabled, the
   * connectivity object for this device in the response will have the connected field set to false
   * with no additional session details. Requires permission to access the SearchIndex action.
   *
   * @returns Success
   *
   * @throws {@link Indices.SearchIndexError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  searchIndex(
    request: Indices.SearchIndexRequest = {},
    options?: RequestOptions,
  ): ApiPromise<SearchIndexResponse, Indices.SearchIndexError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/indices/search"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => indicesSearchRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: searchIndexResponseSchema },
        errorFactory: Indices.SearchIndexError,
      },
      options,
    );
  }
}

export namespace Indices {
  export type DescribeIndexRequest = {
    /** The index name. */
    indexName: string;
  };

  export class DescribeIndexError extends ApiError {
    declare readonly payload:
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeIndexError> = [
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

  export type GetBucketsAggregationRequest = {
    body?: IndicesBucketsRequest;
  };

  export class GetBucketsAggregationError extends ApiError {
    declare readonly payload:
      | Declared<"indexNotReadyException", IndexNotReadyException>
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetBucketsAggregationError> = [
      {
        on: 400,
        kind: "indexNotReadyException",
        decode: { kind: "json", schema: indexNotReadyExceptionSchema },
      },
      {
        on: 500,
        kind: "internalFailureException",
        decode: { kind: "json", schema: internalFailureExceptionSchema },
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

  export type GetCardinalityRequest = {
    body?: IndicesCardinalityRequest;
  };

  export class GetCardinalityError extends ApiError {
    declare readonly payload:
      | Declared<"indexNotReadyException", IndexNotReadyException>
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetCardinalityError> = [
      {
        on: 400,
        kind: "indexNotReadyException",
        decode: { kind: "json", schema: indexNotReadyExceptionSchema },
      },
      {
        on: 500,
        kind: "internalFailureException",
        decode: { kind: "json", schema: internalFailureExceptionSchema },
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

  export type GetPercentilesRequest = {
    body?: IndicesPercentilesRequest;
  };

  export class GetPercentilesError extends ApiError {
    declare readonly payload:
      | Declared<"indexNotReadyException", IndexNotReadyException>
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetPercentilesError> = [
      {
        on: 400,
        kind: "indexNotReadyException",
        decode: { kind: "json", schema: indexNotReadyExceptionSchema },
      },
      {
        on: 500,
        kind: "internalFailureException",
        decode: { kind: "json", schema: internalFailureExceptionSchema },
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

  export type GetStatisticsRequest = {
    body?: IndicesStatisticsRequest;
  };

  export class GetStatisticsError extends ApiError {
    declare readonly payload:
      | Declared<"indexNotReadyException", IndexNotReadyException>
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetStatisticsError> = [
      {
        on: 400,
        kind: "indexNotReadyException",
        decode: { kind: "json", schema: indexNotReadyExceptionSchema },
      },
      {
        on: 500,
        kind: "internalFailureException",
        decode: { kind: "json", schema: internalFailureExceptionSchema },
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

  export type ListIndicesRequest = {
    /**
     * The token used to get the next set of results, or null if there are no additional results.
     */
    nextToken?: string;
    /** The maximum number of results to return at one time. */
    maxResults?: number;
  };

  export class ListIndicesError extends ApiError {
    declare readonly payload:
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListIndicesError> = [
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

  export type SearchIndexRequest = {
    body?: IndicesSearchRequest;
  };

  export class SearchIndexError extends ApiError {
    declare readonly payload:
      | Declared<"indexNotReadyException", IndexNotReadyException>
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<SearchIndexError> = [
      {
        on: 400,
        kind: "indexNotReadyException",
        decode: { kind: "json", schema: indexNotReadyExceptionSchema },
      },
      {
        on: 500,
        kind: "internalFailureException",
        decode: { kind: "json", schema: internalFailureExceptionSchema },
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
