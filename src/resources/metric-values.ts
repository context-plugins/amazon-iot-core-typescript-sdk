import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import * as s from "../core/validation/index.js";
import {
  dimensionValueOperatorSchema,
  type DimensionValueOperator,
} from "../models/dimension-value-operator.js";
import {
  internalFailureExceptionSchema,
  type InternalFailureException,
} from "../models/internal-failure-exception.js";
import {
  invalidRequestExceptionSchema,
  type InvalidRequestException,
} from "../models/invalid-request-exception.js";
import {
  listMetricValuesResponseSchema,
  type ListMetricValuesResponse,
} from "../models/list-metric-values-response.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import type { Servers } from "../servers.js";

export class MetricValues {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * List Metric Values
   *
   * @remarks
   * Lists the values reported for an IoT Device Defender metric (device-side metric, cloud-side
   * metric, or custom metric) by the given thing during the specified time period.
   *
   * @returns Success
   *
   * @throws {@link MetricValues.ListMetricValuesError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listMetricValues(
    request: MetricValues.ListMetricValuesRequest,
    options?: RequestOptions,
  ): ApiPromise<ListMetricValuesResponse, MetricValues.ListMetricValuesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/metric-values"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "thingName", value: request.thingName, schema: s.string() },
          { name: "metricName", value: request.metricName, schema: s.string() },
          { name: "startTime", value: request.startTime, schema: s.dateTime() },
          { name: "endTime", value: request.endTime, schema: s.dateTime() },
          { name: "dimensionName", value: request.dimensionName, schema: s.optional(s.string()) },
          {
            name: "dimensionValueOperator",
            value: request.dimensionValueOperator,
            schema: s.optional(s.lazy(() => dimensionValueOperatorSchema)),
          },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listMetricValuesResponseSchema },
        errorFactory: MetricValues.ListMetricValuesError,
      },
      options,
    );
  }
}

export namespace MetricValues {
  export type ListMetricValuesRequest = {
    /** The name of the thing for which security profile metric values are returned. */
    thingName: string;
    /** The name of the security profile metric for which values are returned. */
    metricName: string;
    /** The start of the time period for which metric values are returned. */
    startTime: Date;
    /** The end of the time period for which metric values are returned. */
    endTime: Date;
    /** The dimension name. */
    dimensionName?: string;
    /** The dimension value operator. */
    dimensionValueOperator?: DimensionValueOperator;
    /** The maximum number of results to return at one time. */
    maxResults?: number;
    /** The token for the next set of results. */
    nextToken?: string;
  };

  export class ListMetricValuesError extends ApiError {
    declare readonly payload:
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListMetricValuesError> = [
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
