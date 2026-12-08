import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  accessDeniedExceptionSchema,
  type AccessDeniedException,
} from "../models/access-denied-exception.js";
import {
  apiIotwirelessConflictExceptionSchema,
  type ApiIotwirelessConflictException,
} from "../models/api-iotwireless-conflict-exception.js";
import {
  apiIotwirelessInternalServerExceptionSchema,
  type ApiIotwirelessInternalServerException,
} from "../models/api-iotwireless-internal-server-exception.js";
import {
  apiIotwirelessResourceNotFoundExceptionSchema,
  type ApiIotwirelessResourceNotFoundException,
} from "../models/api-iotwireless-resource-not-found-exception.js";
import {
  apiIotwirelessThrottlingExceptionSchema,
  type ApiIotwirelessThrottlingException,
} from "../models/api-iotwireless-throttling-exception.js";
import {
  apiIotwirelessValidationExceptionSchema,
  type ApiIotwirelessValidationException,
} from "../models/api-iotwireless-validation-exception.js";
import {
  conflictingResourceUpdateExceptionSchema,
  type ConflictingResourceUpdateException,
} from "../models/conflicting-resource-update-exception.js";
import { createThingResponseSchema, type CreateThingResponse } from "../models/create-thing-response.js";
import {
  describeJobExecutionResponseSchema,
  type DescribeJobExecutionResponse,
} from "../models/describe-job-execution-response.js";
import {
  describeThingResponseSchema,
  type DescribeThingResponse,
} from "../models/describe-thing-response.js";
import {
  internalFailureExceptionSchema,
  type InternalFailureException,
} from "../models/internal-failure-exception.js";
import {
  invalidRequestExceptionSchema,
  type InvalidRequestException,
} from "../models/invalid-request-exception.js";
import {
  invalidStateTransitionExceptionSchema,
  type InvalidStateTransitionException,
} from "../models/invalid-state-transition-exception.js";
import {
  listJobExecutionsForJobResponseSchema,
  type ListJobExecutionsForJobResponse,
} from "../models/list-job-executions-for-job-response.js";
import {
  listJobExecutionsForThingResponseSchema,
  type ListJobExecutionsForThingResponse,
} from "../models/list-job-executions-for-thing-response.js";
import {
  listThingGroupsForThingResponseSchema,
  type ListThingGroupsForThingResponse,
} from "../models/list-thing-groups-for-thing-response.js";
import {
  listThingPrincipalsResponseSchema,
  type ListThingPrincipalsResponse,
} from "../models/list-thing-principals-response.js";
import {
  listThingsInBillingGroupResponseSchema,
  type ListThingsInBillingGroupResponse,
} from "../models/list-things-in-billing-group-response.js";
import {
  listThingsInThingGroupResponseSchema,
  type ListThingsInThingGroupResponse,
} from "../models/list-things-in-thing-group-response.js";
import { listThingsResponseSchema, type ListThingsResponse } from "../models/list-things-response.js";
import {
  registerThingResponseSchema,
  type RegisterThingResponse,
} from "../models/register-thing-response.js";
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
import { statusVariantKeydvkSchema, type StatusVariantKeydvk } from "../models/status-variant-keydvk.js";
import {
  thingPrincipalTypeListThingPrincipalsV2Schema,
  type ThingPrincipalTypeListThingPrincipalsV2,
} from "../models/thing-principal-type-list-thing-principals-v2.js";
import {
  thingsJobsCancelRequestSchema,
  type ThingsJobsCancelRequest,
} from "../models/things-jobs-cancel-request.js";
import {
  thingsRequestRegisterThingSchema,
  type ThingsRequestRegisterThing,
} from "../models/things-request-register-thing.js";
import {
  thingsRequestUpdateThingSchema,
  type ThingsRequestUpdateThing,
} from "../models/things-request-update-thing.js";
import { thingsRequestSchema, type ThingsRequest } from "../models/things-request.js";
import { unauthorizedExceptionSchema, type UnauthorizedException } from "../models/unauthorized-exception.js";
import {
  versionConflictExceptionSchema,
  type VersionConflictException,
} from "../models/version-conflict-exception.js";
import {
  wirelessDevicesThingRequestSchema,
  type WirelessDevicesThingRequest,
} from "../models/wireless-devices-thing-request.js";
import {
  wirelessGatewaysThingRequestSchema,
  type WirelessGatewaysThingRequest,
} from "../models/wireless-gateways-thing-request.js";
import type { Servers } from "../servers.js";

export class Things {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Associate Wireless Device With Thing
   *
   * @remarks
   * Associates a wireless device with a thing.
   *
   * @returns Success
   *
   * @throws {@link Things.AssociateWirelessDeviceWithThingError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  associateWirelessDeviceWithThing(
    request: Things.AssociateWirelessDeviceWithThingRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Things.AssociateWirelessDeviceWithThingError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.secondary("/wireless-devices/{Id}/thing"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "Id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => wirelessDevicesThingRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Things.AssociateWirelessDeviceWithThingError,
      },
      options,
    );
  }

  /**
   * Associate Wireless Gateway With Thing
   *
   * @remarks
   * Associates a wireless gateway with a thing.
   *
   * @returns Success
   *
   * @throws {@link Things.AssociateWirelessGatewayWithThingError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  associateWirelessGatewayWithThing(
    request: Things.AssociateWirelessGatewayWithThingRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Things.AssociateWirelessGatewayWithThingError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.secondary("/wireless-gateways/{Id}/thing"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "Id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => wirelessGatewaysThingRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Things.AssociateWirelessGatewayWithThingError,
      },
      options,
    );
  }

  /**
   * Attach Thing Principal
   *
   * @remarks
   * Attaches the specified principal to the specified thing. A principal can be X.509 certificates,
   * Amazon Cognito identities or federated identities. Requires permission to access the
   * AttachThingPrincipal action.
   *
   * @returns Success
   *
   * @throws {@link Things.AttachThingPrincipal2Error} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  attachThingPrincipal2(
    request: Things.AttachThingPrincipal2Request,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Things.AttachThingPrincipal2Error> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/things/{thingName}/principals"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "thingName", value: request.thingName, schema: s.string() }],
        query: [
          {
            name: "thingPrincipalType",
            value: request.thingPrincipalType,
            schema: s.optional(s.lazy(() => thingPrincipalTypeListThingPrincipalsV2Schema)),
          },
        ],
        headers: [
          { name: "x-amzn-principal", value: request.xAmznPrincipal, schema: s.string() },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Things.AttachThingPrincipal2Error,
      },
      options,
    );
  }

  /**
   * Cancel Job Execution
   *
   * @remarks
   * Cancels the execution of a job for a given thing. Requires permission to access the
   * CancelJobExecution action.
   *
   * @returns Success
   *
   * @throws {@link Things.CancelJobExecutionError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  cancelJobExecution(
    request: Things.CancelJobExecutionRequest,
    options?: RequestOptions,
  ): ApiPromise<string, Things.CancelJobExecutionError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/things/{thingName}/jobs/{jobId}/cancel"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "jobId", value: request.jobId, schema: s.string() },
          { name: "thingName", value: request.thingName, schema: s.string() },
        ],
        query: [{ name: "force", value: request.force, schema: s.optional(s.boolean()) }],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => thingsJobsCancelRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: Things.CancelJobExecutionError,
      },
      options,
    );
  }

  /**
   * Create Thing
   *
   * @remarks
   * Creates a thing record in the registry. If this call is made multiple times using the same
   * thing name and configuration, the call will succeed. If this call is made with the same thing
   * name but different configuration a ResourceAlreadyExistsException is thrown. This is a control
   * plane operation. See Authorization for information about authorizing control plane actions.
   * Requires permission to access the CreateThing action.
   *
   * @returns Success
   *
   * @throws {@link Things.CreateThingError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createThing(
    request: Things.CreateThingRequest,
    options?: RequestOptions,
  ): ApiPromise<CreateThingResponse, Things.CreateThingError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/things/{thingName}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "thingName", value: request.thingName, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: s.optional(s.lazy(() => thingsRequestSchema)) },
      },
      {
        success: { kind: "json", schema: createThingResponseSchema },
        errorFactory: Things.CreateThingError,
      },
      options,
    );
  }

  /**
   * Delete Job Execution
   *
   * @remarks
   * Deletes a job execution. Requires permission to access the DeleteJobExecution action.
   *
   * @returns Success
   *
   * @throws {@link Things.DeleteJobExecutionError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteJobExecution(
    request: Things.DeleteJobExecutionRequest,
    options?: RequestOptions,
  ): ApiPromise<string, Things.DeleteJobExecutionError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default(
          "/things/{thingName}/jobs/{jobId}/executionNumber/{executionNumber}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "jobId", value: request.jobId, schema: s.string() },
          { name: "thingName", value: request.thingName, schema: s.string() },
          { name: "executionNumber", value: request.executionNumber, schema: s.int() },
        ],
        query: [
          { name: "force", value: request.force, schema: s.optional(s.boolean()) },
          { name: "namespaceId", value: request.namespaceId, schema: s.optional(s.string()) },
        ],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: Things.DeleteJobExecutionError,
      },
      options,
    );
  }

  /**
   * Delete Thing
   *
   * @remarks
   * Deletes the specified thing. Returns successfully with no error if the deletion is successful
   * or you specify a thing that doesn't exist. Requires permission to access the DeleteThing
   * action.
   *
   * @returns Success
   *
   * @throws {@link Things.DeleteThingError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteThing(
    request: Things.DeleteThingRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Things.DeleteThingError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/things/{thingName}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "thingName", value: request.thingName, schema: s.string() }],
        query: [{ name: "expectedVersion", value: request.expectedVersion, schema: s.optional(s.int()) }],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Things.DeleteThingError,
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
   * @throws {@link Things.DescribeJobExecution2Error} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeJobExecution2(
    request: Things.DescribeJobExecution2Request,
    options?: RequestOptions,
  ): ApiPromise<DescribeJobExecutionResponse, Things.DescribeJobExecution2Error> {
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
        errorFactory: Things.DescribeJobExecution2Error,
      },
      options,
    );
  }

  /**
   * Describe Thing
   *
   * @remarks
   * Gets information about the specified thing. Requires permission to access the DescribeThing
   * action.
   *
   * @returns Success
   *
   * @throws {@link Things.DescribeThingError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeThing(
    request: Things.DescribeThingRequest,
    options?: RequestOptions,
  ): ApiPromise<DescribeThingResponse, Things.DescribeThingError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/things/{thingName}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "thingName", value: request.thingName, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: describeThingResponseSchema },
        errorFactory: Things.DescribeThingError,
      },
      options,
    );
  }

  /**
   * Detach Thing Principal
   *
   * @remarks
   * Detaches the specified principal from the specified thing. A principal can be X.509
   * certificates, IAM users, groups, and roles, Amazon Cognito identities or federated identities.
   * This call is asynchronous. It might take several seconds for the detachment to propagate.
   * Requires permission to access the DetachThingPrincipal action.
   *
   * @returns Success
   *
   * @throws {@link Things.DetachThingPrincipal2Error} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  detachThingPrincipal2(
    request: Things.DetachThingPrincipal2Request,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Things.DetachThingPrincipal2Error> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/things/{thingName}/principals"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "thingName", value: request.thingName, schema: s.string() }],
        query: [],
        headers: [
          { name: "x-amzn-principal", value: request.xAmznPrincipal, schema: s.string() },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Things.DetachThingPrincipal2Error,
      },
      options,
    );
  }

  /**
   * Disassociate Wireless Device From Thing
   *
   * @remarks
   * Disassociates a wireless device from its currently associated thing.
   *
   * @returns Success
   *
   * @throws {@link Things.DisassociateWirelessDeviceFromThingError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  disassociateWirelessDeviceFromThing(
    request: Things.DisassociateWirelessDeviceFromThingRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Things.DisassociateWirelessDeviceFromThingError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.secondary("/wireless-devices/{Id}/thing"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "Id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Things.DisassociateWirelessDeviceFromThingError,
      },
      options,
    );
  }

  /**
   * Disassociate Wireless Gateway From Thing
   *
   * @remarks
   * Disassociates a wireless gateway from its currently associated thing.
   *
   * @returns Success
   *
   * @throws {@link Things.DisassociateWirelessGatewayFromThingError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  disassociateWirelessGatewayFromThing(
    request: Things.DisassociateWirelessGatewayFromThingRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Things.DisassociateWirelessGatewayFromThingError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.secondary("/wireless-gateways/{Id}/thing"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "Id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Things.DisassociateWirelessGatewayFromThingError,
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
   * @throws {@link Things.ListJobExecutionsForJob2Error} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listJobExecutionsForJob2(
    request: Things.ListJobExecutionsForJob2Request,
    options?: RequestOptions,
  ): ApiPromise<ListJobExecutionsForJobResponse, Things.ListJobExecutionsForJob2Error> {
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
        errorFactory: Things.ListJobExecutionsForJob2Error,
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
   * @throws {@link Things.ListJobExecutionsForThing2Error} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listJobExecutionsForThing2(
    request: Things.ListJobExecutionsForThing2Request,
    options?: RequestOptions,
  ): ApiPromise<ListJobExecutionsForThingResponse, Things.ListJobExecutionsForThing2Error> {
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
        errorFactory: Things.ListJobExecutionsForThing2Error,
      },
      options,
    );
  }

  /**
   * List Thing Groups For Thing
   *
   * @remarks
   * List the thing groups to which the specified thing belongs. Requires permission to access the
   * ListThingGroupsForThing action.
   *
   * @returns Success
   *
   * @throws {@link Things.ListThingGroupsForThing2Error} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listThingGroupsForThing2(
    request: Things.ListThingGroupsForThing2Request,
    options?: RequestOptions,
  ): ApiPromise<ListThingGroupsForThingResponse, Things.ListThingGroupsForThing2Error> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/things/{thingName}/thing-groups"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "thingName", value: request.thingName, schema: s.string() }],
        query: [
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listThingGroupsForThingResponseSchema },
        errorFactory: Things.ListThingGroupsForThing2Error,
      },
      options,
    );
  }

  /**
   * List Thing Principals
   *
   * @remarks
   * Lists the principals associated with the specified thing. A principal can be X.509
   * certificates, IAM users, groups, and roles, Amazon Cognito identities or federated identities.
   * Requires permission to access the ListThingPrincipals action.
   *
   * @returns Success
   *
   * @throws {@link Things.ListThingPrincipals2Error} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listThingPrincipals2(
    request: Things.ListThingPrincipals2Request,
    options?: RequestOptions,
  ): ApiPromise<ListThingPrincipalsResponse, Things.ListThingPrincipals2Error> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/things/{thingName}/principals"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "thingName", value: request.thingName, schema: s.string() }],
        query: [
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listThingPrincipalsResponseSchema },
        errorFactory: Things.ListThingPrincipals2Error,
      },
      options,
    );
  }

  /**
   * List Things
   *
   * @remarks
   * Lists your things. Use the attributeName and attributeValue parameters to filter your things.
   * For example, calling ListThings with attributeName=Color and attributeValue=Red retrieves all
   * things in the registry that contain an attribute Color with the value Red. For more
   * information, see List Things from the Amazon Web Services IoT Core Developer Guide. Requires
   * permission to access the ListThings action. You will not be charged for calling this API if an
   * Access denied error is returned. You will also not be charged if no attributes or pagination
   * token was provided in request and no pagination token and no results were returned.
   *
   * @returns Success
   *
   * @throws {@link Things.ListThingsError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listThings(
    request: Things.ListThingsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListThingsResponse, Things.ListThingsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/things"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "attributeName", value: request.attributeName, schema: s.optional(s.string()) },
          { name: "attributeValue", value: request.attributeValue, schema: s.optional(s.string()) },
          { name: "thingTypeName", value: request.thingTypeName, schema: s.optional(s.string()) },
          {
            name: "usePrefixAttributeValue",
            value: request.usePrefixAttributeValue,
            schema: s.optional(s.boolean()),
          },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listThingsResponseSchema },
        errorFactory: Things.ListThingsError,
      },
      options,
    );
  }

  /**
   * List Things In Billing Group
   *
   * @remarks
   * Lists the things you have added to the given billing group. Requires permission to access the
   * ListThingsInBillingGroup action.
   *
   * @returns Success
   *
   * @throws {@link Things.ListThingsInBillingGroup2Error} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listThingsInBillingGroup2(
    request: Things.ListThingsInBillingGroup2Request,
    options?: RequestOptions,
  ): ApiPromise<ListThingsInBillingGroupResponse, Things.ListThingsInBillingGroup2Error> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/billing-groups/{billingGroupName}/things"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "billingGroupName", value: request.billingGroupName, schema: s.string() }],
        query: [
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listThingsInBillingGroupResponseSchema },
        errorFactory: Things.ListThingsInBillingGroup2Error,
      },
      options,
    );
  }

  /**
   * List Things In Thing Group
   *
   * @remarks
   * Lists the things in the specified group. Requires permission to access the
   * ListThingsInThingGroup action.
   *
   * @returns Success
   *
   * @throws {@link Things.ListThingsInThingGroup2Error} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listThingsInThingGroup2(
    request: Things.ListThingsInThingGroup2Request,
    options?: RequestOptions,
  ): ApiPromise<ListThingsInThingGroupResponse, Things.ListThingsInThingGroup2Error> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/thing-groups/{thingGroupName}/things"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "thingGroupName", value: request.thingGroupName, schema: s.string() }],
        query: [
          { name: "recursive", value: request.recursive, schema: s.optional(s.boolean()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listThingsInThingGroupResponseSchema },
        errorFactory: Things.ListThingsInThingGroup2Error,
      },
      options,
    );
  }

  /**
   * Register Thing
   *
   * @remarks
   * Provisions a thing in the device registry. RegisterThing calls other IoT control plane APIs.
   * These calls might exceed your account level IoT Throttling Limits and cause throttle errors.
   * Please contact Amazon Web Services Customer Support to raise your throttling limits if
   * necessary. Requires permission to access the RegisterThing action.
   *
   * @returns Success
   *
   * @throws {@link Things.RegisterThingError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  registerThing(
    request: Things.RegisterThingRequest = {},
    options?: RequestOptions,
  ): ApiPromise<RegisterThingResponse, Things.RegisterThingError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/things"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => thingsRequestRegisterThingSchema)),
        },
      },
      {
        success: { kind: "json", schema: registerThingResponseSchema },
        errorFactory: Things.RegisterThingError,
      },
      options,
    );
  }

  /**
   * Update Thing
   *
   * @remarks
   * Updates the data for a thing. Requires permission to access the UpdateThing action.
   *
   * @returns Success
   *
   * @throws {@link Things.UpdateThingError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateThing(
    request: Things.UpdateThingRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Things.UpdateThingError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default("/things/{thingName}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "thingName", value: request.thingName, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => thingsRequestUpdateThingSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Things.UpdateThingError,
      },
      options,
    );
  }
}

export namespace Things {
  export type AssociateWirelessDeviceWithThingRequest = {
    /** The ID of the resource to update. */
    id: string;
    body?: WirelessDevicesThingRequest;
  };

  export class AssociateWirelessDeviceWithThingError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"apiIotwirelessConflictException", ApiIotwirelessConflictException>
      | Declared<"apiIotwirelessInternalServerException", ApiIotwirelessInternalServerException>
      | Declared<"apiIotwirelessResourceNotFoundException", ApiIotwirelessResourceNotFoundException>
      | Declared<"apiIotwirelessThrottlingException", ApiIotwirelessThrottlingException>
      | Declared<"apiIotwirelessValidationException", ApiIotwirelessValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<AssociateWirelessDeviceWithThingError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 409,
        kind: "apiIotwirelessConflictException",
        decode: { kind: "json", schema: apiIotwirelessConflictExceptionSchema },
      },
      {
        on: 500,
        kind: "apiIotwirelessInternalServerException",
        decode: { kind: "json", schema: apiIotwirelessInternalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "apiIotwirelessResourceNotFoundException",
        decode: { kind: "json", schema: apiIotwirelessResourceNotFoundExceptionSchema },
      },
      {
        on: 429,
        kind: "apiIotwirelessThrottlingException",
        decode: { kind: "json", schema: apiIotwirelessThrottlingExceptionSchema },
      },
      {
        on: 400,
        kind: "apiIotwirelessValidationException",
        decode: { kind: "json", schema: apiIotwirelessValidationExceptionSchema },
      },
    ];
  }

  export type AssociateWirelessGatewayWithThingRequest = {
    /** The ID of the resource to update. */
    id: string;
    body?: WirelessGatewaysThingRequest;
  };

  export class AssociateWirelessGatewayWithThingError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"apiIotwirelessConflictException", ApiIotwirelessConflictException>
      | Declared<"apiIotwirelessInternalServerException", ApiIotwirelessInternalServerException>
      | Declared<"apiIotwirelessResourceNotFoundException", ApiIotwirelessResourceNotFoundException>
      | Declared<"apiIotwirelessThrottlingException", ApiIotwirelessThrottlingException>
      | Declared<"apiIotwirelessValidationException", ApiIotwirelessValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<AssociateWirelessGatewayWithThingError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 409,
        kind: "apiIotwirelessConflictException",
        decode: { kind: "json", schema: apiIotwirelessConflictExceptionSchema },
      },
      {
        on: 500,
        kind: "apiIotwirelessInternalServerException",
        decode: { kind: "json", schema: apiIotwirelessInternalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "apiIotwirelessResourceNotFoundException",
        decode: { kind: "json", schema: apiIotwirelessResourceNotFoundExceptionSchema },
      },
      {
        on: 429,
        kind: "apiIotwirelessThrottlingException",
        decode: { kind: "json", schema: apiIotwirelessThrottlingExceptionSchema },
      },
      {
        on: 400,
        kind: "apiIotwirelessValidationException",
        decode: { kind: "json", schema: apiIotwirelessValidationExceptionSchema },
      },
    ];
  }

  export type AttachThingPrincipal2Request = {
    /** The name of the thing. */
    thingName: string;
    /**
     * The type of the relation you want to specify when you attach a principal to a thing.
     * EXCLUSIVE_THING - Attaches the specified principal to the specified thing, exclusively. The
     * thing will be the only thing that’s attached to the principal. NON_EXCLUSIVE_THING - Attaches
     * the specified principal to the specified thing. Multiple things can be attached to the
     * principal.
     */
    thingPrincipalType?: ThingPrincipalTypeListThingPrincipalsV2;
    /**
     * The principal, which can be a certificate ARN (as returned from the CreateCertificate
     * operation) or an Amazon Cognito ID.
     */
    xAmznPrincipal: string;
  };

  export class AttachThingPrincipal2Error extends ApiError {
    declare readonly payload:
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<AttachThingPrincipal2Error> = [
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

  export type CancelJobExecutionRequest = {
    /** The ID of the job to be canceled. */
    jobId: string;
    /** The name of the thing whose execution of the job will be canceled. */
    thingName: string;
    /**
     * (Optional) If true the job execution will be canceled if it has status IN_PROGRESS or QUEUED,
     * otherwise the job execution will be canceled only if it has status QUEUED. If you attempt to
     * cancel a job execution that is IN_PROGRESS, and you do not set force to true, then an
     * InvalidStateTransitionException will be thrown. The default is false. Canceling a job
     * execution which is "IN_PROGRESS", will cause the device to be unable to update the job
     * execution status. Use caution and ensure that the device is able to recover to a valid state.
     */
    force?: boolean;
    body?: ThingsJobsCancelRequest;
  };

  export class CancelJobExecutionError extends ApiError {
    declare readonly payload:
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"invalidStateTransitionException", InvalidStateTransitionException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CancelJobExecutionError> = [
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

  export type CreateThingRequest = {
    /**
     * The name of the thing to create. You can't change a thing's name after you create it. To
     * change a thing's name, you must create a new thing, give it the new name, and then delete the
     * old thing.
     */
    thingName: string;
    body?: ThingsRequest;
  };

  export class CreateThingError extends ApiError {
    declare readonly payload:
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceAlreadyExistsException", ResourceAlreadyExistsException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateThingError> = [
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

  export type DeleteJobExecutionRequest = {
    /** The ID of the job whose execution on a particular device will be deleted. */
    jobId: string;
    /** The name of the thing whose job execution will be deleted. */
    thingName: string;
    /**
     * The ID of the job execution to be deleted. The executionNumber refers to the execution of a
     * particular job on a particular device. Note that once a job execution is deleted, the
     * executionNumber may be reused by IoT, so be sure you get and use the correct value here.
     */
    executionNumber: number;
    /**
     * (Optional) When true, you can delete a job execution which is "IN_PROGRESS". Otherwise, you
     * can only delete a job execution which is in a terminal state ("SUCCEEDED", "FAILED",
     * "REJECTED", "REMOVED" or "CANCELED") or an exception will occur. The default is false.
     * Deleting a job execution which is "IN_PROGRESS", will cause the device to be unable to access
     * job information or update the job execution status. Use caution and ensure that the device is
     * able to recover to a valid state.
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

  export class DeleteJobExecutionError extends ApiError {
    declare readonly payload:
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"invalidStateTransitionException", InvalidStateTransitionException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteJobExecutionError> = [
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

  export type DeleteThingRequest = {
    /** The name of the thing to delete. */
    thingName: string;
    /**
     * The expected version of the thing record in the registry. If the version of the record in the
     * registry does not match the expected version specified in the request, the DeleteThing
     * request is rejected with a VersionConflictException.
     */
    expectedVersion?: number;
  };

  export class DeleteThingError extends ApiError {
    declare readonly payload:
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Declared<"versionConflictException", VersionConflictException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteThingError> = [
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
      {
        on: 409,
        kind: "versionConflictException",
        decode: { kind: "json", schema: versionConflictExceptionSchema },
      },
    ];
  }

  export type DescribeJobExecution2Request = {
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

  export class DescribeJobExecution2Error extends ApiError {
    declare readonly payload:
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeJobExecution2Error> = [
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

  export type DescribeThingRequest = {
    /** The name of the thing. */
    thingName: string;
  };

  export class DescribeThingError extends ApiError {
    declare readonly payload:
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeThingError> = [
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

  export type DetachThingPrincipal2Request = {
    /** The name of the thing. */
    thingName: string;
    /**
     * If the principal is a certificate, this value must be ARN of the certificate. If the
     * principal is an Amazon Cognito identity, this value must be the ID of the Amazon Cognito
     * identity.
     */
    xAmznPrincipal: string;
  };

  export class DetachThingPrincipal2Error extends ApiError {
    declare readonly payload:
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DetachThingPrincipal2Error> = [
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

  export type DisassociateWirelessDeviceFromThingRequest = {
    /** The ID of the resource to update. */
    id: string;
  };

  export class DisassociateWirelessDeviceFromThingError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"apiIotwirelessConflictException", ApiIotwirelessConflictException>
      | Declared<"apiIotwirelessInternalServerException", ApiIotwirelessInternalServerException>
      | Declared<"apiIotwirelessResourceNotFoundException", ApiIotwirelessResourceNotFoundException>
      | Declared<"apiIotwirelessThrottlingException", ApiIotwirelessThrottlingException>
      | Declared<"apiIotwirelessValidationException", ApiIotwirelessValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DisassociateWirelessDeviceFromThingError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 409,
        kind: "apiIotwirelessConflictException",
        decode: { kind: "json", schema: apiIotwirelessConflictExceptionSchema },
      },
      {
        on: 500,
        kind: "apiIotwirelessInternalServerException",
        decode: { kind: "json", schema: apiIotwirelessInternalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "apiIotwirelessResourceNotFoundException",
        decode: { kind: "json", schema: apiIotwirelessResourceNotFoundExceptionSchema },
      },
      {
        on: 429,
        kind: "apiIotwirelessThrottlingException",
        decode: { kind: "json", schema: apiIotwirelessThrottlingExceptionSchema },
      },
      {
        on: 400,
        kind: "apiIotwirelessValidationException",
        decode: { kind: "json", schema: apiIotwirelessValidationExceptionSchema },
      },
    ];
  }

  export type DisassociateWirelessGatewayFromThingRequest = {
    /** The ID of the resource to update. */
    id: string;
  };

  export class DisassociateWirelessGatewayFromThingError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"apiIotwirelessConflictException", ApiIotwirelessConflictException>
      | Declared<"apiIotwirelessInternalServerException", ApiIotwirelessInternalServerException>
      | Declared<"apiIotwirelessResourceNotFoundException", ApiIotwirelessResourceNotFoundException>
      | Declared<"apiIotwirelessThrottlingException", ApiIotwirelessThrottlingException>
      | Declared<"apiIotwirelessValidationException", ApiIotwirelessValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DisassociateWirelessGatewayFromThingError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 409,
        kind: "apiIotwirelessConflictException",
        decode: { kind: "json", schema: apiIotwirelessConflictExceptionSchema },
      },
      {
        on: 500,
        kind: "apiIotwirelessInternalServerException",
        decode: { kind: "json", schema: apiIotwirelessInternalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "apiIotwirelessResourceNotFoundException",
        decode: { kind: "json", schema: apiIotwirelessResourceNotFoundExceptionSchema },
      },
      {
        on: 429,
        kind: "apiIotwirelessThrottlingException",
        decode: { kind: "json", schema: apiIotwirelessThrottlingExceptionSchema },
      },
      {
        on: 400,
        kind: "apiIotwirelessValidationException",
        decode: { kind: "json", schema: apiIotwirelessValidationExceptionSchema },
      },
    ];
  }

  export type ListJobExecutionsForJob2Request = {
    /** The unique identifier you assigned to this job when it was created. */
    jobId: string;
    /** The status of the job. */
    status?: StatusVariantKeydvk;
    /** The maximum number of results to be returned per request. */
    maxResults?: number;
    /** The token to retrieve the next set of results. */
    nextToken?: string;
  };

  export class ListJobExecutionsForJob2Error extends ApiError {
    declare readonly payload:
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListJobExecutionsForJob2Error> = [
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

  export type ListJobExecutionsForThing2Request = {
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

  export class ListJobExecutionsForThing2Error extends ApiError {
    declare readonly payload:
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListJobExecutionsForThing2Error> = [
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

  export type ListThingGroupsForThing2Request = {
    /** The thing name. */
    thingName: string;
    /**
     * To retrieve the next set of results, the nextToken value from a previous response; otherwise
     * null to receive the first set of results.
     */
    nextToken?: string;
    /** The maximum number of results to return at one time. */
    maxResults?: number;
  };

  export class ListThingGroupsForThing2Error extends ApiError {
    declare readonly payload:
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListThingGroupsForThing2Error> = [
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

  export type ListThingPrincipals2Request = {
    /** The name of the thing. */
    thingName: string;
    /**
     * To retrieve the next set of results, the nextToken value from a previous response; otherwise
     * null to receive the first set of results.
     */
    nextToken?: string;
    /** The maximum number of results to return in this operation. */
    maxResults?: number;
  };

  export class ListThingPrincipals2Error extends ApiError {
    declare readonly payload:
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListThingPrincipals2Error> = [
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

  export type ListThingsRequest = {
    /**
     * To retrieve the next set of results, the nextToken value from a previous response; otherwise
     * null to receive the first set of results.
     */
    nextToken?: string;
    /** The maximum number of results to return in this operation. */
    maxResults?: number;
    /** The attribute name used to search for things. */
    attributeName?: string;
    /** The attribute value used to search for things. */
    attributeValue?: string;
    /** The name of the thing type used to search for things. */
    thingTypeName?: string;
    /**
     * When true, the action returns the thing resources with attribute values that start with the
     * attributeValue provided. When false, or not present, the action returns only the thing
     * resources with attribute values that match the entire attributeValue provided.
     */
    usePrefixAttributeValue?: boolean;
  };

  export class ListThingsError extends ApiError {
    declare readonly payload:
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListThingsError> = [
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

  export type ListThingsInBillingGroup2Request = {
    /** The name of the billing group. */
    billingGroupName: string;
    /**
     * To retrieve the next set of results, the nextToken value from a previous response; otherwise
     * null to receive the first set of results.
     */
    nextToken?: string;
    /** The maximum number of results to return per request. */
    maxResults?: number;
  };

  export class ListThingsInBillingGroup2Error extends ApiError {
    declare readonly payload:
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListThingsInBillingGroup2Error> = [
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

  export type ListThingsInThingGroup2Request = {
    /** The thing group name. */
    thingGroupName: string;
    /** When true, list things in this thing group and in all child groups as well. */
    recursive?: boolean;
    /**
     * To retrieve the next set of results, the nextToken value from a previous response; otherwise
     * null to receive the first set of results.
     */
    nextToken?: string;
    /** The maximum number of results to return at one time. */
    maxResults?: number;
  };

  export class ListThingsInThingGroup2Error extends ApiError {
    declare readonly payload:
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListThingsInThingGroup2Error> = [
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

  export type RegisterThingRequest = {
    body?: ThingsRequestRegisterThing;
  };

  export class RegisterThingError extends ApiError {
    declare readonly payload:
      | Declared<"conflictingResourceUpdateException", ConflictingResourceUpdateException>
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<RegisterThingError> = [
      {
        on: 409,
        kind: "conflictingResourceUpdateException",
        decode: { kind: "json", schema: conflictingResourceUpdateExceptionSchema },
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

  export type UpdateThingRequest = {
    /**
     * The name of the thing to update. You can't change a thing's name. To change a thing's name,
     * you must create a new thing, give it the new name, and then delete the old thing.
     */
    thingName: string;
    body?: ThingsRequestUpdateThing;
  };

  export class UpdateThingError extends ApiError {
    declare readonly payload:
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Declared<"versionConflictException", VersionConflictException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateThingError> = [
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
      {
        on: 409,
        kind: "versionConflictException",
        decode: { kind: "json", schema: versionConflictExceptionSchema },
      },
    ];
  }
}
