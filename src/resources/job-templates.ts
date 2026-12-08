import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import { conflictExceptionSchema, type ConflictException } from "../models/conflict-exception.js";
import {
  createJobTemplateResponseSchema,
  type CreateJobTemplateResponse,
} from "../models/create-job-template-response.js";
import {
  describeJobTemplateResponseSchema,
  type DescribeJobTemplateResponse,
} from "../models/describe-job-template-response.js";
import {
  internalFailureExceptionSchema,
  type InternalFailureException,
} from "../models/internal-failure-exception.js";
import {
  invalidRequestExceptionSchema,
  type InvalidRequestException,
} from "../models/invalid-request-exception.js";
import { jobTemplatesRequestSchema, type JobTemplatesRequest } from "../models/job-templates-request.js";
import {
  limitExceededExceptionSchema,
  type LimitExceededException,
} from "../models/limit-exceeded-exception.js";
import {
  listJobTemplatesResponseSchema,
  type ListJobTemplatesResponse,
} from "../models/list-job-templates-response.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import type { Servers } from "../servers.js";

export class JobTemplates {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Job Template
   *
   * @remarks
   * Creates a job template. Requires permission to access the CreateJobTemplate action.
   *
   * @returns Success
   *
   * @throws {@link JobTemplates.CreateJobTemplateError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createJobTemplate(
    request: JobTemplates.CreateJobTemplateRequest,
    options?: RequestOptions,
  ): ApiPromise<CreateJobTemplateResponse, JobTemplates.CreateJobTemplateError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/job-templates/{jobTemplateId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "jobTemplateId", value: request.jobTemplateId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => jobTemplatesRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createJobTemplateResponseSchema },
        errorFactory: JobTemplates.CreateJobTemplateError,
      },
      options,
    );
  }

  /**
   * Delete Job Template
   *
   * @remarks
   * Deletes the specified job template.
   *
   * @returns Success
   *
   * @throws {@link JobTemplates.DeleteJobTemplateError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteJobTemplate(
    request: JobTemplates.DeleteJobTemplateRequest,
    options?: RequestOptions,
  ): ApiPromise<string, JobTemplates.DeleteJobTemplateError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/job-templates/{jobTemplateId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "jobTemplateId", value: request.jobTemplateId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: JobTemplates.DeleteJobTemplateError,
      },
      options,
    );
  }

  /**
   * Describe Job Template
   *
   * @remarks
   * Returns information about a job template.
   *
   * @returns Success
   *
   * @throws {@link JobTemplates.DescribeJobTemplateError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeJobTemplate(
    request: JobTemplates.DescribeJobTemplateRequest,
    options?: RequestOptions,
  ): ApiPromise<DescribeJobTemplateResponse, JobTemplates.DescribeJobTemplateError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/job-templates/{jobTemplateId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "jobTemplateId", value: request.jobTemplateId, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: describeJobTemplateResponseSchema },
        errorFactory: JobTemplates.DescribeJobTemplateError,
      },
      options,
    );
  }

  /**
   * List Job Templates
   *
   * @remarks
   * Returns a list of job templates. Requires permission to access the ListJobTemplates action.
   *
   * @returns Success
   *
   * @throws {@link JobTemplates.ListJobTemplatesError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listJobTemplates(
    request: JobTemplates.ListJobTemplatesRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListJobTemplatesResponse, JobTemplates.ListJobTemplatesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/job-templates"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listJobTemplatesResponseSchema },
        errorFactory: JobTemplates.ListJobTemplatesError,
      },
      options,
    );
  }
}

export namespace JobTemplates {
  export type CreateJobTemplateRequest = {
    /**
     * A unique identifier for the job template. We recommend using a UUID. Alpha-numeric
     * characters, "-", and "_" are valid for use here.
     */
    jobTemplateId: string;
    body?: JobTemplatesRequest;
  };

  export class CreateJobTemplateError extends ApiError {
    declare readonly payload:
      | Declared<"conflictException", ConflictException>
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"limitExceededException", LimitExceededException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateJobTemplateError> = [
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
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
    ];
  }

  export type DeleteJobTemplateRequest = {
    /** The unique identifier of the job template to delete. */
    jobTemplateId: string;
  };

  export class DeleteJobTemplateError extends ApiError {
    declare readonly payload:
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteJobTemplateError> = [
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

  export type DescribeJobTemplateRequest = {
    /** The unique identifier of the job template. */
    jobTemplateId: string;
  };

  export class DescribeJobTemplateError extends ApiError {
    declare readonly payload:
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeJobTemplateError> = [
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

  export type ListJobTemplatesRequest = {
    /** The maximum number of results to return in the list. */
    maxResults?: number;
    /** The token to use to return the next set of results in the list. */
    nextToken?: string;
  };

  export class ListJobTemplatesError extends ApiError {
    declare readonly payload:
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListJobTemplatesError> = [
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
}
