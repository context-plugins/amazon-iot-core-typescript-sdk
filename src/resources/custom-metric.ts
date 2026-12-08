import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  createCustomMetricResponseSchema,
  type CreateCustomMetricResponse,
} from "../models/create-custom-metric-response.js";
import {
  customMetricRequestUpdateCustomMetricSchema,
  type CustomMetricRequestUpdateCustomMetric,
} from "../models/custom-metric-request-update-custom-metric.js";
import { customMetricRequestSchema, type CustomMetricRequest } from "../models/custom-metric-request.js";
import {
  describeCustomMetricResponseSchema,
  type DescribeCustomMetricResponse,
} from "../models/describe-custom-metric-response.js";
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
  listCustomMetricsResponseSchema,
  type ListCustomMetricsResponse,
} from "../models/list-custom-metrics-response.js";
import {
  resourceAlreadyExistsExceptionSchema,
  type ResourceAlreadyExistsException,
} from "../models/resource-already-exists-exception.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import {
  updateCustomMetricResponseSchema,
  type UpdateCustomMetricResponse,
} from "../models/update-custom-metric-response.js";
import type { Servers } from "../servers.js";

export class CustomMetric {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Custom Metric
   *
   * @remarks
   * The IoT Device Defender detect feature will no longer be available to new customers starting
   * August 31, 2026. If you would like to use the detect feature, sign up prior to August 31, 2026.
   * To learn about alternatives to IoT Device Defender detect, see IoT Device Defender detect
   * feature availability change in the IoT Device Defender Developer Guide. There is no change to
   * IoT Device Defender audit availability. Use this API to define a Custom Metric published by
   * your devices to Device Defender. Requires permission to access the CreateCustomMetric action.
   *
   * @returns Success
   *
   * @throws {@link CustomMetric.CreateCustomMetricError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createCustomMetric(
    request: CustomMetric.CreateCustomMetricRequest,
    options?: RequestOptions,
  ): ApiPromise<CreateCustomMetricResponse, CustomMetric.CreateCustomMetricError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/custom-metric/{metricName}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "metricName", value: request.metricName, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => customMetricRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createCustomMetricResponseSchema },
        errorFactory: CustomMetric.CreateCustomMetricError,
      },
      options,
    );
  }

  /**
   * Delete Custom Metric
   *
   * @remarks
   * The IoT Device Defender detect feature will no longer be available to new customers starting
   * August 31, 2026. If you would like to use the detect feature, sign up prior to August 31, 2026.
   * To learn about alternatives to IoT Device Defender detect, see IoT Device Defender detect
   * feature availability change in the IoT Device Defender Developer Guide. There is no change to
   * IoT Device Defender audit availability. Deletes a Device Defender detect custom metric.
   * Requires permission to access the DeleteCustomMetric action. Before you can delete a custom
   * metric, you must first remove the custom metric from all security profiles it's a part of. The
   * security profile associated with the custom metric can be found using the ListSecurityProfiles
   * API with metricName set to your custom metric name.
   *
   * @returns Success
   *
   * @throws {@link CustomMetric.DeleteCustomMetricError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteCustomMetric(
    request: CustomMetric.DeleteCustomMetricRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, CustomMetric.DeleteCustomMetricError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/custom-metric/{metricName}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "metricName", value: request.metricName, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: CustomMetric.DeleteCustomMetricError,
      },
      options,
    );
  }

  /**
   * Describe Custom Metric
   *
   * @remarks
   * The IoT Device Defender detect feature will no longer be available to new customers starting
   * August 31, 2026. If you would like to use the detect feature, sign up prior to August 31, 2026.
   * To learn about alternatives to IoT Device Defender detect, see IoT Device Defender detect
   * feature availability change in the IoT Device Defender Developer Guide. There is no change to
   * IoT Device Defender audit availability. Gets information about a Device Defender detect custom
   * metric. Requires permission to access the DescribeCustomMetric action.
   *
   * @returns Success
   *
   * @throws {@link CustomMetric.DescribeCustomMetricError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeCustomMetric(
    request: CustomMetric.DescribeCustomMetricRequest,
    options?: RequestOptions,
  ): ApiPromise<DescribeCustomMetricResponse, CustomMetric.DescribeCustomMetricError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/custom-metric/{metricName}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "metricName", value: request.metricName, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: describeCustomMetricResponseSchema },
        errorFactory: CustomMetric.DescribeCustomMetricError,
      },
      options,
    );
  }

  /**
   * List Custom Metrics
   *
   * @remarks
   * The IoT Device Defender detect feature will no longer be available to new customers starting
   * August 31, 2026. If you would like to use the detect feature, sign up prior to August 31, 2026.
   * To learn about alternatives to IoT Device Defender detect, see IoT Device Defender detect
   * feature availability change in the IoT Device Defender Developer Guide. There is no change to
   * IoT Device Defender audit availability. Lists your Device Defender detect custom metrics.
   * Requires permission to access the ListCustomMetrics action.
   *
   * @returns Success
   *
   * @throws {@link CustomMetric.ListCustomMetricsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listCustomMetrics(
    request: CustomMetric.ListCustomMetricsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListCustomMetricsResponse, CustomMetric.ListCustomMetricsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/custom-metrics"),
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
        success: { kind: "json", schema: listCustomMetricsResponseSchema },
        errorFactory: CustomMetric.ListCustomMetricsError,
      },
      options,
    );
  }

  /**
   * Update Custom Metric
   *
   * @remarks
   * The IoT Device Defender detect feature will no longer be available to new customers starting
   * August 31, 2026. If you would like to use the detect feature, sign up prior to August 31, 2026.
   * To learn about alternatives to IoT Device Defender detect, see IoT Device Defender detect
   * feature availability change in the IoT Device Defender Developer Guide. There is no change to
   * IoT Device Defender audit availability. Updates a Device Defender detect custom metric.
   * Requires permission to access the UpdateCustomMetric action.
   *
   * @returns Success
   *
   * @throws {@link CustomMetric.UpdateCustomMetricError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateCustomMetric(
    request: CustomMetric.UpdateCustomMetricRequest,
    options?: RequestOptions,
  ): ApiPromise<UpdateCustomMetricResponse, CustomMetric.UpdateCustomMetricError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default("/custom-metric/{metricName}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "metricName", value: request.metricName, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => customMetricRequestUpdateCustomMetricSchema)),
        },
      },
      {
        success: { kind: "json", schema: updateCustomMetricResponseSchema },
        errorFactory: CustomMetric.UpdateCustomMetricError,
      },
      options,
    );
  }
}

export namespace CustomMetric {
  export type CreateCustomMetricRequest = {
    /**
     * The name of the custom metric. This will be used in the metric report submitted from the
     * device/thing. The name can't begin with aws:. You can't change the name after you define it.
     */
    metricName: string;
    body?: CustomMetricRequest;
  };

  export class CreateCustomMetricError extends ApiError {
    declare readonly payload:
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"limitExceededException", LimitExceededException>
      | Declared<"resourceAlreadyExistsException", ResourceAlreadyExistsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateCustomMetricError> = [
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

  export type DeleteCustomMetricRequest = {
    /** The name of the custom metric. */
    metricName: string;
  };

  export class DeleteCustomMetricError extends ApiError {
    declare readonly payload:
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteCustomMetricError> = [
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

  export type DescribeCustomMetricRequest = {
    /** The name of the custom metric. */
    metricName: string;
  };

  export class DescribeCustomMetricError extends ApiError {
    declare readonly payload:
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeCustomMetricError> = [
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

  export type ListCustomMetricsRequest = {
    /** The token for the next set of results. */
    nextToken?: string;
    /** The maximum number of results to return at one time. The default is 25. */
    maxResults?: number;
  };

  export class ListCustomMetricsError extends ApiError {
    declare readonly payload:
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListCustomMetricsError> = [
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

  export type UpdateCustomMetricRequest = {
    /** The name of the custom metric. Cannot be updated. */
    metricName: string;
    body?: CustomMetricRequestUpdateCustomMetric;
  };

  export class UpdateCustomMetricError extends ApiError {
    declare readonly payload:
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateCustomMetricError> = [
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
