import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  describeDetectMitigationActionsTaskResponseSchema,
  type DescribeDetectMitigationActionsTaskResponse,
} from "../models/describe-detect-mitigation-actions-task-response.js";
import {
  detectMitigationactionsTasksRequestSchema,
  type DetectMitigationactionsTasksRequest,
} from "../models/detect-mitigationactions-tasks-request.js";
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
  listDetectMitigationActionsExecutionsResponseSchema,
  type ListDetectMitigationActionsExecutionsResponse,
} from "../models/list-detect-mitigation-actions-executions-response.js";
import {
  listDetectMitigationActionsTasksResponseSchema,
  type ListDetectMitigationActionsTasksResponse,
} from "../models/list-detect-mitigation-actions-tasks-response.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import {
  startDetectMitigationActionsTaskResponseSchema,
  type StartDetectMitigationActionsTaskResponse,
} from "../models/start-detect-mitigation-actions-task-response.js";
import type { Servers } from "../servers.js";

export class Detect {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Cancel Detect Mitigation Actions Task
   *
   * @remarks
   * The IoT Device Defender detect feature will no longer be available to new customers starting
   * August 31, 2026. If you would like to use the detect feature, sign up prior to August 31, 2026.
   * To learn about alternatives to IoT Device Defender detect, see IoT Device Defender detect
   * feature availability change in the IoT Device Defender Developer Guide. There is no change to
   * IoT Device Defender audit availability. Cancels a Device Defender ML Detect mitigation action.
   * Requires permission to access the CancelDetectMitigationActionsTask action.
   *
   * @returns Success
   *
   * @throws {@link Detect.CancelDetectMitigationActionsTaskError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  cancelDetectMitigationActionsTask(
    request: Detect.CancelDetectMitigationActionsTaskRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Detect.CancelDetectMitigationActionsTaskError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/detect/mitigationactions/tasks/{taskId}/cancel"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "taskId", value: request.taskId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Detect.CancelDetectMitigationActionsTaskError,
      },
      options,
    );
  }

  /**
   * Describe Detect Mitigation Actions Task
   *
   * @remarks
   * The IoT Device Defender detect feature will no longer be available to new customers starting
   * August 31, 2026. If you would like to use the detect feature, sign up prior to August 31, 2026.
   * To learn about alternatives to IoT Device Defender detect, see IoT Device Defender detect
   * feature availability change in the IoT Device Defender Developer Guide. There is no change to
   * IoT Device Defender audit availability. Gets information about a Device Defender ML Detect
   * mitigation action. Requires permission to access the DescribeDetectMitigationActionsTask
   * action.
   *
   * @returns Success
   *
   * @throws {@link Detect.DescribeDetectMitigationActionsTaskError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeDetectMitigationActionsTask(
    request: Detect.DescribeDetectMitigationActionsTaskRequest,
    options?: RequestOptions,
  ): ApiPromise<
    DescribeDetectMitigationActionsTaskResponse,
    Detect.DescribeDetectMitigationActionsTaskError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/detect/mitigationactions/tasks/{taskId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "taskId", value: request.taskId, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: describeDetectMitigationActionsTaskResponseSchema },
        errorFactory: Detect.DescribeDetectMitigationActionsTaskError,
      },
      options,
    );
  }

  /**
   * List Detect Mitigation Actions Executions
   *
   * @remarks
   * The IoT Device Defender detect feature will no longer be available to new customers starting
   * August 31, 2026. If you would like to use the detect feature, sign up prior to August 31, 2026.
   * To learn about alternatives to IoT Device Defender detect, see IoT Device Defender detect
   * feature availability change in the IoT Device Defender Developer Guide. There is no change to
   * IoT Device Defender audit availability. Lists mitigation actions executions for a Device
   * Defender ML Detect Security Profile. Requires permission to access the
   * ListDetectMitigationActionsExecutions action.
   *
   * @returns Success
   *
   * @throws {@link Detect.ListDetectMitigationActionsExecutionsError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listDetectMitigationActionsExecutions(
    request: Detect.ListDetectMitigationActionsExecutionsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<
    ListDetectMitigationActionsExecutionsResponse,
    Detect.ListDetectMitigationActionsExecutionsError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/detect/mitigationactions/executions"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "taskId", value: request.taskId, schema: s.optional(s.string()) },
          { name: "violationId", value: request.violationId, schema: s.optional(s.string()) },
          { name: "thingName", value: request.thingName, schema: s.optional(s.string()) },
          { name: "startTime", value: request.startTime, schema: s.optional(s.dateTime()) },
          { name: "endTime", value: request.endTime, schema: s.optional(s.dateTime()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listDetectMitigationActionsExecutionsResponseSchema },
        errorFactory: Detect.ListDetectMitigationActionsExecutionsError,
      },
      options,
    );
  }

  /**
   * List Detect Mitigation Actions Tasks
   *
   * @remarks
   * The IoT Device Defender detect feature will no longer be available to new customers starting
   * August 31, 2026. If you would like to use the detect feature, sign up prior to August 31, 2026.
   * To learn about alternatives to IoT Device Defender detect, see IoT Device Defender detect
   * feature availability change in the IoT Device Defender Developer Guide. There is no change to
   * IoT Device Defender audit availability. List of Device Defender ML Detect mitigation actions
   * tasks. Requires permission to access the ListDetectMitigationActionsTasks action.
   *
   * @returns Success
   *
   * @throws {@link Detect.ListDetectMitigationActionsTasksError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listDetectMitigationActionsTasks(
    request: Detect.ListDetectMitigationActionsTasksRequest,
    options?: RequestOptions,
  ): ApiPromise<ListDetectMitigationActionsTasksResponse, Detect.ListDetectMitigationActionsTasksError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/detect/mitigationactions/tasks"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "startTime", value: request.startTime, schema: s.dateTime() },
          { name: "endTime", value: request.endTime, schema: s.dateTime() },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listDetectMitigationActionsTasksResponseSchema },
        errorFactory: Detect.ListDetectMitigationActionsTasksError,
      },
      options,
    );
  }

  /**
   * Start Detect Mitigation Actions Task
   *
   * @remarks
   * The IoT Device Defender detect feature will no longer be available to new customers starting
   * August 31, 2026. If you would like to use the detect feature, sign up prior to August 31, 2026.
   * To learn about alternatives to IoT Device Defender detect, see IoT Device Defender detect
   * feature availability change in the IoT Device Defender Developer Guide. There is no change to
   * IoT Device Defender audit availability. Starts a Device Defender ML Detect mitigation actions
   * task. Requires permission to access the StartDetectMitigationActionsTask action.
   *
   * @returns Success
   *
   * @throws {@link Detect.StartDetectMitigationActionsTaskError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  startDetectMitigationActionsTask(
    request: Detect.StartDetectMitigationActionsTaskRequest,
    options?: RequestOptions,
  ): ApiPromise<StartDetectMitigationActionsTaskResponse, Detect.StartDetectMitigationActionsTaskError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/detect/mitigationactions/tasks/{taskId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "taskId", value: request.taskId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => detectMitigationactionsTasksRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: startDetectMitigationActionsTaskResponseSchema },
        errorFactory: Detect.StartDetectMitigationActionsTaskError,
      },
      options,
    );
  }
}

export namespace Detect {
  export type CancelDetectMitigationActionsTaskRequest = {
    /** The unique identifier of the task. */
    taskId: string;
  };

  export class CancelDetectMitigationActionsTaskError extends ApiError {
    declare readonly payload:
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CancelDetectMitigationActionsTaskError> = [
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

  export type DescribeDetectMitigationActionsTaskRequest = {
    /** The unique identifier of the task. */
    taskId: string;
  };

  export class DescribeDetectMitigationActionsTaskError extends ApiError {
    declare readonly payload:
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeDetectMitigationActionsTaskError> = [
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

  export type ListDetectMitigationActionsExecutionsRequest = {
    /** The unique identifier of the task. */
    taskId?: string;
    /** The unique identifier of the violation. */
    violationId?: string;
    /** The name of the thing whose mitigation actions are listed. */
    thingName?: string;
    /**
     * A filter to limit results to those found after the specified time. You must specify either
     * the startTime and endTime or the taskId, but not both.
     */
    startTime?: Date;
    /**
     * The end of the time period for which ML Detect mitigation actions executions are returned.
     */
    endTime?: Date;
    /** The maximum number of results to return at one time. The default is 25. */
    maxResults?: number;
    /** The token for the next set of results. */
    nextToken?: string;
  };

  export class ListDetectMitigationActionsExecutionsError extends ApiError {
    declare readonly payload:
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListDetectMitigationActionsExecutionsError> = [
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

  export type ListDetectMitigationActionsTasksRequest = {
    /**
     * A filter to limit results to those found after the specified time. You must specify either
     * the startTime and endTime or the taskId, but not both.
     */
    startTime: Date;
    /** The end of the time period for which ML Detect mitigation actions tasks are returned. */
    endTime: Date;
    /** The maximum number of results to return at one time. The default is 25. */
    maxResults?: number;
    /** The token for the next set of results. */
    nextToken?: string;
  };

  export class ListDetectMitigationActionsTasksError extends ApiError {
    declare readonly payload:
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListDetectMitigationActionsTasksError> = [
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

  export type StartDetectMitigationActionsTaskRequest = {
    /** The unique identifier of the task. */
    taskId: string;
    body?: DetectMitigationactionsTasksRequest;
  };

  export class StartDetectMitigationActionsTaskError extends ApiError {
    declare readonly payload:
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"limitExceededException", LimitExceededException>
      | Undeclared;

    static readonly errors: ErrorDecoders<StartDetectMitigationActionsTaskError> = [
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
    ];
  }
}
