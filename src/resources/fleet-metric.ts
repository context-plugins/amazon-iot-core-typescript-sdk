import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  createFleetMetricResponseSchema,
  type CreateFleetMetricResponse,
} from "../models/create-fleet-metric-response.js";
import {
  describeFleetMetricResponseSchema,
  type DescribeFleetMetricResponse,
} from "../models/describe-fleet-metric-response.js";
import {
  fleetMetricRequestUpdateFleetMetricSchema,
  type FleetMetricRequestUpdateFleetMetric,
} from "../models/fleet-metric-request-update-fleet-metric.js";
import { fleetMetricRequestSchema, type FleetMetricRequest } from "../models/fleet-metric-request.js";
import {
  indexNotReadyExceptionSchema,
  type IndexNotReadyException,
} from "../models/index-not-ready-exception.js";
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
  listFleetMetricsResponseSchema,
  type ListFleetMetricsResponse,
} from "../models/list-fleet-metrics-response.js";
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

export class FleetMetric {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Fleet Metric
   *
   * @remarks
   * Creates a fleet metric. Requires permission to access the CreateFleetMetric action.
   *
   * @returns Success
   *
   * @throws {@link FleetMetric.CreateFleetMetricError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createFleetMetric(
    request: FleetMetric.CreateFleetMetricRequest,
    options?: RequestOptions,
  ): ApiPromise<CreateFleetMetricResponse, FleetMetric.CreateFleetMetricError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/fleet-metric/{metricName}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "metricName", value: request.metricName, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => fleetMetricRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createFleetMetricResponseSchema },
        errorFactory: FleetMetric.CreateFleetMetricError,
      },
      options,
    );
  }

  /**
   * Delete Fleet Metric
   *
   * @remarks
   * Deletes the specified fleet metric. Returns successfully with no error if the deletion is
   * successful or you specify a fleet metric that doesn't exist. Requires permission to access the
   * DeleteFleetMetric action.
   *
   * @returns Success
   *
   * @throws {@link FleetMetric.DeleteFleetMetricError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteFleetMetric(
    request: FleetMetric.DeleteFleetMetricRequest,
    options?: RequestOptions,
  ): ApiPromise<string, FleetMetric.DeleteFleetMetricError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/fleet-metric/{metricName}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "metricName", value: request.metricName, schema: s.string() }],
        query: [{ name: "expectedVersion", value: request.expectedVersion, schema: s.optional(s.int()) }],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: FleetMetric.DeleteFleetMetricError,
      },
      options,
    );
  }

  /**
   * Describe Fleet Metric
   *
   * @remarks
   * Gets information about the specified fleet metric. Requires permission to access the
   * DescribeFleetMetric action.
   *
   * @returns Success
   *
   * @throws {@link FleetMetric.DescribeFleetMetricError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeFleetMetric(
    request: FleetMetric.DescribeFleetMetricRequest,
    options?: RequestOptions,
  ): ApiPromise<DescribeFleetMetricResponse, FleetMetric.DescribeFleetMetricError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/fleet-metric/{metricName}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "metricName", value: request.metricName, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: describeFleetMetricResponseSchema },
        errorFactory: FleetMetric.DescribeFleetMetricError,
      },
      options,
    );
  }

  /**
   * List Fleet Metrics
   *
   * @remarks
   * Lists all your fleet metrics. Requires permission to access the ListFleetMetrics action.
   *
   * @returns Success
   *
   * @throws {@link FleetMetric.ListFleetMetricsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listFleetMetrics(
    request: FleetMetric.ListFleetMetricsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListFleetMetricsResponse, FleetMetric.ListFleetMetricsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/fleet-metrics"),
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
        success: { kind: "json", schema: listFleetMetricsResponseSchema },
        errorFactory: FleetMetric.ListFleetMetricsError,
      },
      options,
    );
  }

  /**
   * Update Fleet Metric
   *
   * @remarks
   * Updates the data for a fleet metric. Requires permission to access the UpdateFleetMetric
   * action.
   *
   * @returns Success
   *
   * @throws {@link FleetMetric.UpdateFleetMetricError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateFleetMetric(
    request: FleetMetric.UpdateFleetMetricRequest,
    options?: RequestOptions,
  ): ApiPromise<string, FleetMetric.UpdateFleetMetricError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default("/fleet-metric/{metricName}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "metricName", value: request.metricName, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => fleetMetricRequestUpdateFleetMetricSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: FleetMetric.UpdateFleetMetricError,
      },
      options,
    );
  }
}

export namespace FleetMetric {
  export type CreateFleetMetricRequest = {
    /** The name of the fleet metric to create. */
    metricName: string;
    body?: FleetMetricRequest;
  };

  export class CreateFleetMetricError extends ApiError {
    declare readonly payload:
      | Declared<"indexNotReadyException", IndexNotReadyException>
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"limitExceededException", LimitExceededException>
      | Declared<"resourceAlreadyExistsException", ResourceAlreadyExistsException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateFleetMetricError> = [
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

  export type DeleteFleetMetricRequest = {
    /** The name of the fleet metric to delete. */
    metricName: string;
    /** The expected version of the fleet metric to delete. */
    expectedVersion?: number;
  };

  export class DeleteFleetMetricError extends ApiError {
    declare readonly payload:
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Declared<"versionConflictException", VersionConflictException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteFleetMetricError> = [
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
      {
        on: 409,
        kind: "versionConflictException",
        decode: { kind: "json", schema: versionConflictExceptionSchema },
      },
    ];
  }

  export type DescribeFleetMetricRequest = {
    /** The name of the fleet metric to describe. */
    metricName: string;
  };

  export class DescribeFleetMetricError extends ApiError {
    declare readonly payload:
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeFleetMetricError> = [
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

  export type ListFleetMetricsRequest = {
    /**
     * To retrieve the next set of results, the nextToken value from a previous response; otherwise
     * null to receive the first set of results.
     */
    nextToken?: string;
    /** The maximum number of results to return in this operation. */
    maxResults?: number;
  };

  export class ListFleetMetricsError extends ApiError {
    declare readonly payload:
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListFleetMetricsError> = [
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

  export type UpdateFleetMetricRequest = {
    /** The name of the fleet metric to update. */
    metricName: string;
    body?: FleetMetricRequestUpdateFleetMetric;
  };

  export class UpdateFleetMetricError extends ApiError {
    declare readonly payload:
      | Declared<"indexNotReadyException", IndexNotReadyException>
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Declared<"versionConflictException", VersionConflictException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateFleetMetricError> = [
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
      {
        on: 409,
        kind: "versionConflictException",
        decode: { kind: "json", schema: versionConflictExceptionSchema },
      },
    ];
  }
}
