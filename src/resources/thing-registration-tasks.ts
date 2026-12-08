import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  describeThingRegistrationTaskResponseSchema,
  type DescribeThingRegistrationTaskResponse,
} from "../models/describe-thing-registration-task-response.js";
import {
  internalFailureExceptionSchema,
  type InternalFailureException,
} from "../models/internal-failure-exception.js";
import {
  invalidRequestExceptionSchema,
  type InvalidRequestException,
} from "../models/invalid-request-exception.js";
import {
  listThingRegistrationTaskReportsResponseSchema,
  type ListThingRegistrationTaskReportsResponse,
} from "../models/list-thing-registration-task-reports-response.js";
import {
  listThingRegistrationTasksResponseSchema,
  type ListThingRegistrationTasksResponse,
} from "../models/list-thing-registration-tasks-response.js";
import {
  reportTypeListThingRegistrationTaskReportsSchema,
  type ReportTypeListThingRegistrationTaskReports,
} from "../models/report-type-list-thing-registration-task-reports.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import {
  startThingRegistrationTaskResponseSchema,
  type StartThingRegistrationTaskResponse,
} from "../models/start-thing-registration-task-response.js";
import {
  statusListThingRegistrationTasksSchema,
  type StatusListThingRegistrationTasks,
} from "../models/status-list-thing-registration-tasks.js";
import {
  thingRegistrationTasksRequestSchema,
  type ThingRegistrationTasksRequest,
} from "../models/thing-registration-tasks-request.js";
import { unauthorizedExceptionSchema, type UnauthorizedException } from "../models/unauthorized-exception.js";
import type { Servers } from "../servers.js";

export class ThingRegistrationTasks {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Describe Thing Registration Task
   *
   * @remarks
   * Describes a bulk thing provisioning task. Requires permission to access the
   * DescribeThingRegistrationTask action.
   *
   * @returns Success
   *
   * @throws {@link ThingRegistrationTasks.DescribeThingRegistrationTaskError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeThingRegistrationTask(
    request: ThingRegistrationTasks.DescribeThingRegistrationTaskRequest,
    options?: RequestOptions,
  ): ApiPromise<
    DescribeThingRegistrationTaskResponse,
    ThingRegistrationTasks.DescribeThingRegistrationTaskError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/thing-registration-tasks/{taskId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "taskId", value: request.taskId, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: describeThingRegistrationTaskResponseSchema },
        errorFactory: ThingRegistrationTasks.DescribeThingRegistrationTaskError,
      },
      options,
    );
  }

  /**
   * List Thing Registration Task Reports
   *
   * @remarks
   * Information about the thing registration tasks.
   *
   * @returns Success
   *
   * @throws {@link ThingRegistrationTasks.ListThingRegistrationTaskReportsError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listThingRegistrationTaskReports(
    request: ThingRegistrationTasks.ListThingRegistrationTaskReportsRequest,
    options?: RequestOptions,
  ): ApiPromise<
    ListThingRegistrationTaskReportsResponse,
    ThingRegistrationTasks.ListThingRegistrationTaskReportsError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/thing-registration-tasks/{taskId}/reports"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "taskId", value: request.taskId, schema: s.string() }],
        query: [
          {
            name: "reportType",
            value: request.reportType,
            schema: reportTypeListThingRegistrationTaskReportsSchema,
          },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listThingRegistrationTaskReportsResponseSchema },
        errorFactory: ThingRegistrationTasks.ListThingRegistrationTaskReportsError,
      },
      options,
    );
  }

  /**
   * List Thing Registration Tasks
   *
   * @remarks
   * List bulk thing provisioning tasks. Requires permission to access the
   * ListThingRegistrationTasks action.
   *
   * @returns Success
   *
   * @throws {@link ThingRegistrationTasks.ListThingRegistrationTasksError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listThingRegistrationTasks(
    request: ThingRegistrationTasks.ListThingRegistrationTasksRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListThingRegistrationTasksResponse, ThingRegistrationTasks.ListThingRegistrationTasksError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/thing-registration-tasks"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          {
            name: "status",
            value: request.status,
            schema: s.optional(s.lazy(() => statusListThingRegistrationTasksSchema)),
          },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listThingRegistrationTasksResponseSchema },
        errorFactory: ThingRegistrationTasks.ListThingRegistrationTasksError,
      },
      options,
    );
  }

  /**
   * Start Thing Registration Task
   *
   * @remarks
   * Creates a bulk thing provisioning task. Requires permission to access the
   * StartThingRegistrationTask action.
   *
   * @returns Success
   *
   * @throws {@link ThingRegistrationTasks.StartThingRegistrationTaskError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  startThingRegistrationTask(
    request: ThingRegistrationTasks.StartThingRegistrationTaskRequest = {},
    options?: RequestOptions,
  ): ApiPromise<StartThingRegistrationTaskResponse, ThingRegistrationTasks.StartThingRegistrationTaskError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/thing-registration-tasks"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => thingRegistrationTasksRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: startThingRegistrationTaskResponseSchema },
        errorFactory: ThingRegistrationTasks.StartThingRegistrationTaskError,
      },
      options,
    );
  }

  /**
   * Stop Thing Registration Task
   *
   * @remarks
   * Cancels a bulk thing provisioning task. Requires permission to access the
   * StopThingRegistrationTask action.
   *
   * @returns Success
   *
   * @throws {@link ThingRegistrationTasks.StopThingRegistrationTaskError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  stopThingRegistrationTask(
    request: ThingRegistrationTasks.StopThingRegistrationTaskRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, ThingRegistrationTasks.StopThingRegistrationTaskError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/thing-registration-tasks/{taskId}/cancel"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "taskId", value: request.taskId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: ThingRegistrationTasks.StopThingRegistrationTaskError,
      },
      options,
    );
  }
}

export namespace ThingRegistrationTasks {
  export type DescribeThingRegistrationTaskRequest = {
    /** The task ID. */
    taskId: string;
  };

  export class DescribeThingRegistrationTaskError extends ApiError {
    declare readonly payload:
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeThingRegistrationTaskError> = [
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
        on: 401,
        kind: "unauthorizedException",
        decode: { kind: "json", schema: unauthorizedExceptionSchema },
      },
    ];
  }

  export type ListThingRegistrationTaskReportsRequest = {
    /** The id of the task. */
    taskId: string;
    /** The type of task report. */
    reportType: ReportTypeListThingRegistrationTaskReports;
    /**
     * To retrieve the next set of results, the nextToken value from a previous response; otherwise
     * null to receive the first set of results.
     */
    nextToken?: string;
    /** The maximum number of results to return per request. */
    maxResults?: number;
  };

  export class ListThingRegistrationTaskReportsError extends ApiError {
    declare readonly payload:
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListThingRegistrationTaskReportsError> = [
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
        on: 401,
        kind: "unauthorizedException",
        decode: { kind: "json", schema: unauthorizedExceptionSchema },
      },
    ];
  }

  export type ListThingRegistrationTasksRequest = {
    /**
     * To retrieve the next set of results, the nextToken value from a previous response; otherwise
     * null to receive the first set of results.
     */
    nextToken?: string;
    /** The maximum number of results to return at one time. */
    maxResults?: number;
    /** The status of the bulk thing provisioning task. */
    status?: StatusListThingRegistrationTasks;
  };

  export class ListThingRegistrationTasksError extends ApiError {
    declare readonly payload:
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListThingRegistrationTasksError> = [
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
        on: 401,
        kind: "unauthorizedException",
        decode: { kind: "json", schema: unauthorizedExceptionSchema },
      },
    ];
  }

  export type StartThingRegistrationTaskRequest = {
    body?: ThingRegistrationTasksRequest;
  };

  export class StartThingRegistrationTaskError extends ApiError {
    declare readonly payload:
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<StartThingRegistrationTaskError> = [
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
        on: 401,
        kind: "unauthorizedException",
        decode: { kind: "json", schema: unauthorizedExceptionSchema },
      },
    ];
  }

  export type StopThingRegistrationTaskRequest = {
    /** The bulk thing provisioning task ID. */
    taskId: string;
  };

  export class StopThingRegistrationTaskError extends ApiError {
    declare readonly payload:
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<StopThingRegistrationTaskError> = [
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
        on: 401,
        kind: "unauthorizedException",
        decode: { kind: "json", schema: unauthorizedExceptionSchema },
      },
    ];
  }
}
