import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  associateTargetsWithJobResponseSchema,
  type AssociateTargetsWithJobResponse,
} from "../models/associate-targets-with-job-response.js";
import { cancelJobResponseSchema, type CancelJobResponse } from "../models/cancel-job-response.js";
import {
  certificateValidationExceptionSchema,
  type CertificateValidationException,
} from "../models/certificate-validation-exception.js";
import { createJobResponseSchema, type CreateJobResponse } from "../models/create-job-response.js";
import {
  dataJobsIotInvalidStateTransitionExceptionSchema,
  type DataJobsIotInvalidStateTransitionException,
} from "../models/data-jobs-iot-invalid-state-transition-exception.js";
import {
  dataJobsIotThrottlingExceptionSchema,
  type DataJobsIotThrottlingException,
} from "../models/data-jobs-iot-throttling-exception.js";
import {
  describeJobExecutionResponseSchema,
  type DescribeJobExecutionResponse,
} from "../models/describe-job-execution-response.js";
import { describeJobResponseSchema, type DescribeJobResponse } from "../models/describe-job-response.js";
import {
  getJobDocumentResponseSchema,
  type GetJobDocumentResponse,
} from "../models/get-job-document-response.js";
import {
  invalidRequestExceptionSchema,
  type InvalidRequestException,
} from "../models/invalid-request-exception.js";
import {
  invalidStateTransitionExceptionSchema,
  type InvalidStateTransitionException,
} from "../models/invalid-state-transition-exception.js";
import { jobsCancelRequestSchema, type JobsCancelRequest } from "../models/jobs-cancel-request.js";
import { jobsRequestUpdateJobSchema, type JobsRequestUpdateJob } from "../models/jobs-request-update-job.js";
import { jobsRequestSchema, type JobsRequest } from "../models/jobs-request.js";
import { jobsTargetsRequestSchema, type JobsTargetsRequest } from "../models/jobs-targets-request.js";
import {
  limitExceededExceptionSchema,
  type LimitExceededException,
} from "../models/limit-exceeded-exception.js";
import {
  listJobExecutionsForJobResponseSchema,
  type ListJobExecutionsForJobResponse,
} from "../models/list-job-executions-for-job-response.js";
import {
  listJobExecutionsForThingResponseSchema,
  type ListJobExecutionsForThingResponse,
} from "../models/list-job-executions-for-thing-response.js";
import { listJobsResponseSchema, type ListJobsResponse } from "../models/list-jobs-response.js";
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
  startNextPendingJobExecutionResponseSchema,
  type StartNextPendingJobExecutionResponse,
} from "../models/start-next-pending-job-execution-response.js";
import { statusListJobsSchema, type StatusListJobs } from "../models/status-list-jobs.js";
import { statusVariantKeydvkSchema, type StatusVariantKeydvk } from "../models/status-variant-keydvk.js";
import {
  targetSelectionListJobsSchema,
  type TargetSelectionListJobs,
} from "../models/target-selection-list-jobs.js";
import {
  thingsJobsNextRequestSchema,
  type ThingsJobsNextRequest,
} from "../models/things-jobs-next-request.js";
import { thingsJobsRequestSchema, type ThingsJobsRequest } from "../models/things-jobs-request.js";
import {
  updateJobExecutionResponseSchema,
  type UpdateJobExecutionResponse,
} from "../models/update-job-execution-response.js";
import type { Servers } from "../servers.js";

export class Jobs {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Associate Targets With Job
   *
   * @remarks
   * Associates a group with a continuous job. The following criteria must be met: The job must have
   * been created with the targetSelection field set to "CONTINUOUS". The job status must currently
   * be "IN_PROGRESS". The total number of targets associated with a job must not exceed 100.
   * Requires permission to access the AssociateTargetsWithJob action.
   *
   * @returns Success
   *
   * @throws {@link Jobs.AssociateTargetsWithJobError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  associateTargetsWithJob(
    request: Jobs.AssociateTargetsWithJobRequest,
    options?: RequestOptions,
  ): ApiPromise<AssociateTargetsWithJobResponse, Jobs.AssociateTargetsWithJobError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/jobs/{jobId}/targets"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "jobId", value: request.jobId, schema: s.string() }],
        query: [{ name: "namespaceId", value: request.namespaceId, schema: s.optional(s.string()) }],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => jobsTargetsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: associateTargetsWithJobResponseSchema },
        errorFactory: Jobs.AssociateTargetsWithJobError,
      },
      options,
    );
  }

  /**
   * Cancel Job
   *
   * @remarks
   * Cancels a job. Requires permission to access the CancelJob action.
   *
   * @returns Success
   *
   * @throws {@link Jobs.CancelJobError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  cancelJob(
    request: Jobs.CancelJobRequest,
    options?: RequestOptions,
  ): ApiPromise<CancelJobResponse, Jobs.CancelJobError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/jobs/{jobId}/cancel"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "jobId", value: request.jobId, schema: s.string() }],
        query: [{ name: "force", value: request.force, schema: s.optional(s.boolean()) }],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => jobsCancelRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: cancelJobResponseSchema },
        errorFactory: Jobs.CancelJobError,
      },
      options,
    );
  }

  /**
   * Create Job
   *
   * @remarks
   * Creates a job. Requires permission to access the CreateJob action.
   *
   * @returns Success
   *
   * @throws {@link Jobs.CreateJobError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createJob(
    request: Jobs.CreateJobRequest,
    options?: RequestOptions,
  ): ApiPromise<CreateJobResponse, Jobs.CreateJobError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/jobs/{jobId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "jobId", value: request.jobId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: s.optional(s.lazy(() => jobsRequestSchema)) },
      },
      {
        success: { kind: "json", schema: createJobResponseSchema },
        errorFactory: Jobs.CreateJobError,
      },
      options,
    );
  }

  /**
   * Delete Job
   *
   * @remarks
   * Deletes a job and its related job executions. Deleting a job may take time, depending on the
   * number of job executions created for the job and various other factors. While the job is being
   * deleted, the status of the job will be shown as "DELETION_IN_PROGRESS". Attempting to delete or
   * cancel a job whose status is already "DELETION_IN_PROGRESS" will result in an error. Only 10
   * jobs may have status "DELETION_IN_PROGRESS" at the same time, or a LimitExceededException will
   * occur. Requires permission to access the DeleteJob action.
   *
   * @returns Success
   *
   * @throws {@link Jobs.DeleteJobError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteJob(
    request: Jobs.DeleteJobRequest,
    options?: RequestOptions,
  ): ApiPromise<string, Jobs.DeleteJobError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/jobs/{jobId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "jobId", value: request.jobId, schema: s.string() }],
        query: [
          { name: "force", value: request.force, schema: s.optional(s.boolean()) },
          { name: "namespaceId", value: request.namespaceId, schema: s.optional(s.string()) },
        ],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: Jobs.DeleteJobError,
      },
      options,
    );
  }

  /**
   * Describe Job
   *
   * @remarks
   * Describes a job. Requires permission to access the DescribeJob action.
   *
   * @returns Success
   *
   * @throws {@link Jobs.DescribeJobError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeJob(
    request: Jobs.DescribeJobRequest,
    options?: RequestOptions,
  ): ApiPromise<DescribeJobResponse, Jobs.DescribeJobError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/jobs/{jobId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "jobId", value: request.jobId, schema: s.string() }],
        query: [
          { name: "beforeSubstitution", value: request.beforeSubstitution, schema: s.optional(s.boolean()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: describeJobResponseSchema },
        errorFactory: Jobs.DescribeJobError,
      },
      options,
    );
  }

  /**
   * Describe Job Execution
   *
   * @remarks
   * Describes a job execution. Requires permission to access the DescribeJobExecution action.
   *
   * @returns Success
   *
   * @throws {@link Jobs.DescribeJobExecutionError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeJobExecution(
    request: Jobs.DescribeJobExecutionRequest,
    options?: RequestOptions,
  ): ApiPromise<DescribeJobExecutionResponse, Jobs.DescribeJobExecutionError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/things/{thingName}/jobs/{jobId}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "jobId", value: request.jobId, schema: s.string() },
          { name: "thingName", value: request.thingName, schema: s.string() },
        ],
        query: [{ name: "executionNumber", value: request.executionNumber, schema: s.optional(s.int()) }],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: describeJobExecutionResponseSchema },
        errorFactory: Jobs.DescribeJobExecutionError,
      },
      options,
    );
  }

  /**
   * Get Job Document
   *
   * @remarks
   * Gets a job document. Requires permission to access the GetJobDocument action.
   *
   * @returns Success
   *
   * @throws {@link Jobs.GetJobDocumentError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getJobDocument(
    request: Jobs.GetJobDocumentRequest,
    options?: RequestOptions,
  ): ApiPromise<GetJobDocumentResponse, Jobs.GetJobDocumentError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/jobs/{jobId}/job-document"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "jobId", value: request.jobId, schema: s.string() }],
        query: [
          { name: "beforeSubstitution", value: request.beforeSubstitution, schema: s.optional(s.boolean()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getJobDocumentResponseSchema },
        errorFactory: Jobs.GetJobDocumentError,
      },
      options,
    );
  }

  /**
   * List Job Executions For Job
   *
   * @remarks
   * Lists the job executions for a job. Requires permission to access the ListJobExecutionsForJob
   * action.
   *
   * @returns Success
   *
   * @throws {@link Jobs.ListJobExecutionsForJobError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listJobExecutionsForJob(
    request: Jobs.ListJobExecutionsForJobRequest,
    options?: RequestOptions,
  ): ApiPromise<ListJobExecutionsForJobResponse, Jobs.ListJobExecutionsForJobError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/jobs/{jobId}/things"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "jobId", value: request.jobId, schema: s.string() }],
        query: [
          {
            name: "status",
            value: request.status,
            schema: s.optional(s.lazy(() => statusVariantKeydvkSchema)),
          },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listJobExecutionsForJobResponseSchema },
        errorFactory: Jobs.ListJobExecutionsForJobError,
      },
      options,
    );
  }

  /**
   * List Job Executions For Thing
   *
   * @remarks
   * Lists the job executions for the specified thing. Requires permission to access the
   * ListJobExecutionsForThing action.
   *
   * @returns Success
   *
   * @throws {@link Jobs.ListJobExecutionsForThingError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listJobExecutionsForThing(
    request: Jobs.ListJobExecutionsForThingRequest,
    options?: RequestOptions,
  ): ApiPromise<ListJobExecutionsForThingResponse, Jobs.ListJobExecutionsForThingError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/things/{thingName}/jobs"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "thingName", value: request.thingName, schema: s.string() }],
        query: [
          {
            name: "status",
            value: request.status,
            schema: s.optional(s.lazy(() => statusVariantKeydvkSchema)),
          },
          { name: "namespaceId", value: request.namespaceId, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "jobId", value: request.jobId, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listJobExecutionsForThingResponseSchema },
        errorFactory: Jobs.ListJobExecutionsForThingError,
      },
      options,
    );
  }

  /**
   * List Jobs
   *
   * @remarks
   * Lists jobs. Requires permission to access the ListJobs action.
   *
   * @returns Success
   *
   * @throws {@link Jobs.ListJobsError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listJobs(
    request: Jobs.ListJobsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListJobsResponse, Jobs.ListJobsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/jobs"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "status", value: request.status, schema: s.optional(s.lazy(() => statusListJobsSchema)) },
          {
            name: "targetSelection",
            value: request.targetSelection,
            schema: s.optional(s.lazy(() => targetSelectionListJobsSchema)),
          },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "thingGroupName", value: request.thingGroupName, schema: s.optional(s.string()) },
          { name: "thingGroupId", value: request.thingGroupId, schema: s.optional(s.string()) },
          { name: "namespaceId", value: request.namespaceId, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listJobsResponseSchema },
        errorFactory: Jobs.ListJobsError,
      },
      options,
    );
  }

  /**
   * Start Next Pending Job Execution
   *
   * @remarks
   * Gets and starts the next pending (status IN_PROGRESS or QUEUED) job execution for a thing.
   * Requires permission to access the StartNextPendingJobExecution action.
   *
   * @returns Success
   *
   * @throws {@link Jobs.StartNextPendingJobExecutionError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  startNextPendingJobExecution(
    request: Jobs.StartNextPendingJobExecutionRequest,
    options?: RequestOptions,
  ): ApiPromise<StartNextPendingJobExecutionResponse, Jobs.StartNextPendingJobExecutionError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.secondaryAwsIoTJobsApi("/things/{thingName}/jobs/$next"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "thingName", value: request.thingName, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => thingsJobsNextRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: startNextPendingJobExecutionResponseSchema },
        errorFactory: Jobs.StartNextPendingJobExecutionError,
      },
      options,
    );
  }

  /**
   * Update Job
   *
   * @remarks
   * Updates supported fields of the specified job. Requires permission to access the UpdateJob
   * action.
   *
   * @returns Success
   *
   * @throws {@link Jobs.UpdateJobError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateJob(
    request: Jobs.UpdateJobRequest,
    options?: RequestOptions,
  ): ApiPromise<string, Jobs.UpdateJobError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default("/jobs/{jobId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "jobId", value: request.jobId, schema: s.string() }],
        query: [{ name: "namespaceId", value: request.namespaceId, schema: s.optional(s.string()) }],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => jobsRequestUpdateJobSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: Jobs.UpdateJobError,
      },
      options,
    );
  }

  /**
   * Update Job Execution
   *
   * @remarks
   * Updates the status of a job execution. Requires permission to access the UpdateJobExecution
   * action.
   *
   * @returns Success
   *
   * @throws {@link Jobs.UpdateJobExecutionError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateJobExecution(
    request: Jobs.UpdateJobExecutionRequest,
    options?: RequestOptions,
  ): ApiPromise<UpdateJobExecutionResponse, Jobs.UpdateJobExecutionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondaryAwsIoTJobsApi("/things/{thingName}/jobs/{jobId}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "jobId", value: request.jobId, schema: s.string() },
          { name: "thingName", value: request.thingName, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => thingsJobsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: updateJobExecutionResponseSchema },
        errorFactory: Jobs.UpdateJobExecutionError,
      },
      options,
    );
  }
}

export namespace Jobs {
  export type AssociateTargetsWithJobRequest = {
    /** The unique identifier you assigned to this job when it was created. */
    jobId: string;
    /**
     * The namespace used to indicate that a job is a customer-managed job. When you specify a value
     * for this parameter, Amazon Web Services IoT Core sends jobs notifications to MQTT topics that
     * contain the value in the following format.
     * $aws/things/THING_NAME/jobs/JOB_ID/notify-namespace-NAMESPACE_ID/ The namespaceId feature is
     * only supported by IoT Greengrass at this time. For more information, see Setting up IoT
     * Greengrass core devices.
     */
    namespaceId?: string;
    body?: JobsTargetsRequest;
  };

  export class AssociateTargetsWithJobError extends ApiError {
    declare readonly payload:
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"limitExceededException", LimitExceededException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Undeclared;

    static readonly errors: ErrorDecoders<AssociateTargetsWithJobError> = [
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
    ];
  }

  export type CancelJobRequest = {
    /** The unique identifier you assigned to this job when it was created. */
    jobId: string;
    /**
     * (Optional) If true job executions with status "IN_PROGRESS" and "QUEUED" are canceled,
     * otherwise only job executions with status "QUEUED" are canceled. The default is false.
     * Canceling a job which is "IN_PROGRESS", will cause a device which is executing the job to be
     * unable to update the job execution status. Use caution and ensure that each device executing
     * a job which is canceled is able to recover to a valid state.
     */
    force?: boolean;
    body?: JobsCancelRequest;
  };

  export class CancelJobError extends ApiError {
    declare readonly payload:
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"limitExceededException", LimitExceededException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CancelJobError> = [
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
    ];
  }

  export type CreateJobRequest = {
    /**
     * A job identifier which must be unique for your account. We recommend using a UUID.
     * Alpha-numeric characters, "-" and "_" are valid for use here.
     */
    jobId: string;
    body?: JobsRequest;
  };

  export class CreateJobError extends ApiError {
    declare readonly payload:
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"limitExceededException", LimitExceededException>
      | Declared<"resourceAlreadyExistsException", ResourceAlreadyExistsException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateJobError> = [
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
    ];
  }

  export type DeleteJobRequest = {
    /**
     * The ID of the job to be deleted. After a job deletion is completed, you may reuse this jobId
     * when you create a new job. However, this is not recommended, and you must ensure that your
     * devices are not using the jobId to refer to the deleted job.
     */
    jobId: string;
    /**
     * (Optional) When true, you can delete a job which is "IN_PROGRESS". Otherwise, you can only
     * delete a job which is in a terminal state ("COMPLETED" or "CANCELED") or an exception will
     * occur. The default is false. Deleting a job which is "IN_PROGRESS", will cause a device which
     * is executing the job to be unable to access job information or update the job execution
     * status. Use caution and ensure that each device executing a job which is deleted is able to
     * recover to a valid state.
     */
    force?: boolean;
    /**
     * The namespace used to indicate that a job is a customer-managed job. When you specify a value
     * for this parameter, Amazon Web Services IoT Core sends jobs notifications to MQTT topics that
     * contain the value in the following format.
     * $aws/things/THING_NAME/jobs/JOB_ID/notify-namespace-NAMESPACE_ID/ The namespaceId feature is
     * only supported by IoT Greengrass at this time. For more information, see Setting up IoT
     * Greengrass core devices.
     */
    namespaceId?: string;
  };

  export class DeleteJobError extends ApiError {
    declare readonly payload:
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"invalidStateTransitionException", InvalidStateTransitionException>
      | Declared<"limitExceededException", LimitExceededException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteJobError> = [
      {
        on: 400,
        kind: "invalidRequestException",
        decode: { kind: "json", schema: invalidRequestExceptionSchema },
      },
      {
        on: 409,
        kind: "invalidStateTransitionException",
        decode: { kind: "json", schema: invalidStateTransitionExceptionSchema },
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
    ];
  }

  export type DescribeJobRequest = {
    /** The unique identifier you assigned to this job when it was created. */
    jobId: string;
    /**
     * Provides a view of the job document before and after the substitution parameters have been
     * resolved with their exact values.
     */
    beforeSubstitution?: boolean;
  };

  export class DescribeJobError extends ApiError {
    declare readonly payload:
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeJobError> = [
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
    ];
  }

  export type DescribeJobExecutionRequest = {
    /** The unique identifier you assigned to this job when it was created. */
    jobId: string;
    /** The name of the thing on which the job execution is running. */
    thingName: string;
    /**
     * A string (consisting of the digits "0" through "9" which is used to specify a particular job
     * execution on a particular device.
     */
    executionNumber?: number;
  };

  export class DescribeJobExecutionError extends ApiError {
    declare readonly payload:
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeJobExecutionError> = [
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
    ];
  }

  export type GetJobDocumentRequest = {
    /** The unique identifier you assigned to this job when it was created. */
    jobId: string;
    /**
     * Provides a view of the job document before and after the substitution parameters have been
     * resolved with their exact values.
     */
    beforeSubstitution?: boolean;
  };

  export class GetJobDocumentError extends ApiError {
    declare readonly payload:
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetJobDocumentError> = [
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
    ];
  }

  export type ListJobExecutionsForJobRequest = {
    /** The unique identifier you assigned to this job when it was created. */
    jobId: string;
    /** The status of the job. */
    status?: StatusVariantKeydvk;
    /** The maximum number of results to be returned per request. */
    maxResults?: number;
    /** The token to retrieve the next set of results. */
    nextToken?: string;
  };

  export class ListJobExecutionsForJobError extends ApiError {
    declare readonly payload:
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListJobExecutionsForJobError> = [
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
    ];
  }

  export type ListJobExecutionsForThingRequest = {
    /** The thing name. */
    thingName: string;
    /** An optional filter that lets you search for jobs that have the specified status. */
    status?: StatusVariantKeydvk;
    /**
     * The namespace used to indicate that a job is a customer-managed job. When you specify a value
     * for this parameter, Amazon Web Services IoT Core sends jobs notifications to MQTT topics that
     * contain the value in the following format.
     * $aws/things/THING_NAME/jobs/JOB_ID/notify-namespace-NAMESPACE_ID/ The namespaceId feature is
     * only supported by IoT Greengrass at this time. For more information, see Setting up IoT
     * Greengrass core devices.
     */
    namespaceId?: string;
    /** The maximum number of results to be returned per request. */
    maxResults?: number;
    /** The token to retrieve the next set of results. */
    nextToken?: string;
    /** The unique identifier you assigned to this job when it was created. */
    jobId?: string;
  };

  export class ListJobExecutionsForThingError extends ApiError {
    declare readonly payload:
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListJobExecutionsForThingError> = [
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
    ];
  }

  export type ListJobsRequest = {
    /** An optional filter that lets you search for jobs that have the specified status. */
    status?: StatusListJobs;
    /**
     * Specifies whether the job will continue to run (CONTINUOUS), or will be complete after all
     * those things specified as targets have completed the job (SNAPSHOT). If continuous, the job
     * may also be run on a thing when a change is detected in a target. For example, a job will run
     * on a thing when the thing is added to a target group, even after the job was completed by all
     * things originally in the group. We recommend that you use continuous jobs instead of snapshot
     * jobs for dynamic thing group targets. By using continuous jobs, devices that join the group
     * receive the job execution even after the jo
     */
    targetSelection?: TargetSelectionListJobs;
    /** The maximum number of results to return per request. */
    maxResults?: number;
    /** The token to retrieve the next set of results. */
    nextToken?: string;
    /** A filter that limits the returned jobs to those for the specified group. */
    thingGroupName?: string;
    /** A filter that limits the returned jobs to those for the specified group. */
    thingGroupId?: string;
    /**
     * The namespace used to indicate that a job is a customer-managed job. When you specify a value
     * for this parameter, Amazon Web Services IoT Core sends jobs notifications to MQTT topics that
     * contain the value in the following format.
     * $aws/things/THING_NAME/jobs/JOB_ID/notify-namespace-NAMESPACE_ID/ The namespaceId feature is
     * only supported by IoT Greengrass at this time. For more information, see Setting up IoT
     * Greengrass core devices.
     */
    namespaceId?: string;
  };

  export class ListJobsError extends ApiError {
    declare readonly payload:
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListJobsError> = [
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
    ];
  }

  export type StartNextPendingJobExecutionRequest = {
    /** The name of the thing associated with the device. */
    thingName: string;
    body?: ThingsJobsNextRequest;
  };

  export class StartNextPendingJobExecutionError extends ApiError {
    declare readonly payload:
      | Declared<"certificateValidationException", CertificateValidationException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"dataJobsIotThrottlingException", DataJobsIotThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<StartNextPendingJobExecutionError> = [
      {
        on: 400,
        kind: "certificateValidationException",
        decode: { kind: "json", schema: certificateValidationExceptionSchema },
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
        on: 429,
        kind: "dataJobsIotThrottlingException",
        decode: { kind: "json", schema: dataJobsIotThrottlingExceptionSchema },
      },
    ];
  }

  export type UpdateJobRequest = {
    /** The ID of the job to be updated. */
    jobId: string;
    /**
     * The namespace used to indicate that a job is a customer-managed job. When you specify a value
     * for this parameter, Amazon Web Services IoT Core sends jobs notifications to MQTT topics that
     * contain the value in the following format.
     * $aws/things/THING_NAME/jobs/JOB_ID/notify-namespace-NAMESPACE_ID/ The namespaceId feature is
     * only supported by IoT Greengrass at this time. For more information, see Setting up IoT
     * Greengrass core devices.
     */
    namespaceId?: string;
    body?: JobsRequestUpdateJob;
  };

  export class UpdateJobError extends ApiError {
    declare readonly payload:
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateJobError> = [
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
    ];
  }

  export type UpdateJobExecutionRequest = {
    /** The unique identifier assigned to this job when it was created. */
    jobId: string;
    /** The name of the thing associated with the device. */
    thingName: string;
    body?: ThingsJobsRequest;
  };

  export class UpdateJobExecutionError extends ApiError {
    declare readonly payload:
      | Declared<"certificateValidationException", CertificateValidationException>
      | Declared<"dataJobsIotInvalidStateTransitionException", DataJobsIotInvalidStateTransitionException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"dataJobsIotThrottlingException", DataJobsIotThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateJobExecutionError> = [
      {
        on: 400,
        kind: "certificateValidationException",
        decode: { kind: "json", schema: certificateValidationExceptionSchema },
      },
      {
        on: 409,
        kind: "dataJobsIotInvalidStateTransitionException",
        decode: { kind: "json", schema: dataJobsIotInvalidStateTransitionExceptionSchema },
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
        on: 429,
        kind: "dataJobsIotThrottlingException",
        decode: { kind: "json", schema: dataJobsIotThrottlingExceptionSchema },
      },
    ];
  }
}
