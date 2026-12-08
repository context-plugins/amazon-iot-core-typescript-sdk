import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  conflictingResourceUpdateExceptionSchema,
  type ConflictingResourceUpdateException,
} from "../models/conflicting-resource-update-exception.js";
import {
  createProvisioningClaimResponseSchema,
  type CreateProvisioningClaimResponse,
} from "../models/create-provisioning-claim-response.js";
import {
  createProvisioningTemplateResponseSchema,
  type CreateProvisioningTemplateResponse,
} from "../models/create-provisioning-template-response.js";
import {
  createProvisioningTemplateVersionResponseSchema,
  type CreateProvisioningTemplateVersionResponse,
} from "../models/create-provisioning-template-version-response.js";
import {
  describeProvisioningTemplateResponseSchema,
  type DescribeProvisioningTemplateResponse,
} from "../models/describe-provisioning-template-response.js";
import {
  describeProvisioningTemplateVersionResponseSchema,
  type DescribeProvisioningTemplateVersionResponse,
} from "../models/describe-provisioning-template-version-response.js";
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
  listProvisioningTemplateVersionsResponseSchema,
  type ListProvisioningTemplateVersionsResponse,
} from "../models/list-provisioning-template-versions-response.js";
import {
  listProvisioningTemplatesResponseSchema,
  type ListProvisioningTemplatesResponse,
} from "../models/list-provisioning-templates-response.js";
import {
  provisioningTemplatesRequestUpdateProvisioningTemplateSchema,
  type ProvisioningTemplatesRequestUpdateProvisioningTemplate,
} from "../models/provisioning-templates-request-update-provisioning-template.js";
import {
  provisioningTemplatesRequestSchema,
  type ProvisioningTemplatesRequest,
} from "../models/provisioning-templates-request.js";
import {
  provisioningTemplatesVersionsRequestSchema,
  type ProvisioningTemplatesVersionsRequest,
} from "../models/provisioning-templates-versions-request.js";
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
import type { Servers } from "../servers.js";

export class ProvisioningTemplates {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Provisioning Claim
   *
   * @remarks
   * Creates a provisioning claim. Requires permission to access the CreateProvisioningClaim action.
   *
   * @returns Success
   *
   * @throws {@link ProvisioningTemplates.CreateProvisioningClaimError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createProvisioningClaim(
    request: ProvisioningTemplates.CreateProvisioningClaimRequest,
    options?: RequestOptions,
  ): ApiPromise<CreateProvisioningClaimResponse, ProvisioningTemplates.CreateProvisioningClaimError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/provisioning-templates/{templateName}/provisioning-claim"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "templateName", value: request.templateName, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: createProvisioningClaimResponseSchema },
        errorFactory: ProvisioningTemplates.CreateProvisioningClaimError,
      },
      options,
    );
  }

  /**
   * Create Provisioning Template
   *
   * @remarks
   * Creates a provisioning template. Requires permission to access the CreateProvisioningTemplate
   * action.
   *
   * @returns Success
   *
   * @throws {@link ProvisioningTemplates.CreateProvisioningTemplateError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createProvisioningTemplate(
    request: ProvisioningTemplates.CreateProvisioningTemplateRequest = {},
    options?: RequestOptions,
  ): ApiPromise<CreateProvisioningTemplateResponse, ProvisioningTemplates.CreateProvisioningTemplateError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/provisioning-templates"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => provisioningTemplatesRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createProvisioningTemplateResponseSchema },
        errorFactory: ProvisioningTemplates.CreateProvisioningTemplateError,
      },
      options,
    );
  }

  /**
   * Create Provisioning Template Version
   *
   * @remarks
   * Creates a new version of a provisioning template. Requires permission to access the
   * CreateProvisioningTemplateVersion action.
   *
   * @returns Success
   *
   * @throws {@link ProvisioningTemplates.CreateProvisioningTemplateVersionError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createProvisioningTemplateVersion(
    request: ProvisioningTemplates.CreateProvisioningTemplateVersionRequest,
    options?: RequestOptions,
  ): ApiPromise<
    CreateProvisioningTemplateVersionResponse,
    ProvisioningTemplates.CreateProvisioningTemplateVersionError
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/provisioning-templates/{templateName}/versions"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "templateName", value: request.templateName, schema: s.string() }],
        query: [{ name: "setAsDefault", value: request.setAsDefault, schema: s.optional(s.boolean()) }],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => provisioningTemplatesVersionsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createProvisioningTemplateVersionResponseSchema },
        errorFactory: ProvisioningTemplates.CreateProvisioningTemplateVersionError,
      },
      options,
    );
  }

  /**
   * Delete Provisioning Template
   *
   * @remarks
   * Deletes a provisioning template. Requires permission to access the DeleteProvisioningTemplate
   * action.
   *
   * @returns Success
   *
   * @throws {@link ProvisioningTemplates.DeleteProvisioningTemplateError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteProvisioningTemplate(
    request: ProvisioningTemplates.DeleteProvisioningTemplateRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, ProvisioningTemplates.DeleteProvisioningTemplateError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/provisioning-templates/{templateName}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "templateName", value: request.templateName, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: ProvisioningTemplates.DeleteProvisioningTemplateError,
      },
      options,
    );
  }

  /**
   * Delete Provisioning Template Version
   *
   * @remarks
   * Deletes a provisioning template version. Requires permission to access the
   * DeleteProvisioningTemplateVersion action.
   *
   * @returns Success
   *
   * @throws {@link ProvisioningTemplates.DeleteProvisioningTemplateVersionError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteProvisioningTemplateVersion(
    request: ProvisioningTemplates.DeleteProvisioningTemplateVersionRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, ProvisioningTemplates.DeleteProvisioningTemplateVersionError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/provisioning-templates/{templateName}/versions/{versionId}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "templateName", value: request.templateName, schema: s.string() },
          { name: "versionId", value: request.versionId, schema: s.int() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: ProvisioningTemplates.DeleteProvisioningTemplateVersionError,
      },
      options,
    );
  }

  /**
   * Describe Provisioning Template
   *
   * @remarks
   * Returns information about a provisioning template. Requires permission to access the
   * DescribeProvisioningTemplate action.
   *
   * @returns Success
   *
   * @throws {@link ProvisioningTemplates.DescribeProvisioningTemplateError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeProvisioningTemplate(
    request: ProvisioningTemplates.DescribeProvisioningTemplateRequest,
    options?: RequestOptions,
  ): ApiPromise<
    DescribeProvisioningTemplateResponse,
    ProvisioningTemplates.DescribeProvisioningTemplateError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/provisioning-templates/{templateName}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "templateName", value: request.templateName, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: describeProvisioningTemplateResponseSchema },
        errorFactory: ProvisioningTemplates.DescribeProvisioningTemplateError,
      },
      options,
    );
  }

  /**
   * Describe Provisioning Template Version
   *
   * @remarks
   * Returns information about a provisioning template version. Requires permission to access the
   * DescribeProvisioningTemplateVersion action.
   *
   * @returns Success
   *
   * @throws {@link ProvisioningTemplates.DescribeProvisioningTemplateVersionError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeProvisioningTemplateVersion(
    request: ProvisioningTemplates.DescribeProvisioningTemplateVersionRequest,
    options?: RequestOptions,
  ): ApiPromise<
    DescribeProvisioningTemplateVersionResponse,
    ProvisioningTemplates.DescribeProvisioningTemplateVersionError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/provisioning-templates/{templateName}/versions/{versionId}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "templateName", value: request.templateName, schema: s.string() },
          { name: "versionId", value: request.versionId, schema: s.int() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: describeProvisioningTemplateVersionResponseSchema },
        errorFactory: ProvisioningTemplates.DescribeProvisioningTemplateVersionError,
      },
      options,
    );
  }

  /**
   * List Provisioning Template Versions
   *
   * @remarks
   * A list of provisioning template versions. Requires permission to access the
   * ListProvisioningTemplateVersions action.
   *
   * @returns Success
   *
   * @throws {@link ProvisioningTemplates.ListProvisioningTemplateVersionsError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listProvisioningTemplateVersions(
    request: ProvisioningTemplates.ListProvisioningTemplateVersionsRequest,
    options?: RequestOptions,
  ): ApiPromise<
    ListProvisioningTemplateVersionsResponse,
    ProvisioningTemplates.ListProvisioningTemplateVersionsError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/provisioning-templates/{templateName}/versions"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "templateName", value: request.templateName, schema: s.string() }],
        query: [
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listProvisioningTemplateVersionsResponseSchema },
        errorFactory: ProvisioningTemplates.ListProvisioningTemplateVersionsError,
      },
      options,
    );
  }

  /**
   * List Provisioning Templates
   *
   * @remarks
   * Lists the provisioning templates in your Amazon Web Services account. Requires permission to
   * access the ListProvisioningTemplates action.
   *
   * @returns Success
   *
   * @throws {@link ProvisioningTemplates.ListProvisioningTemplatesError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listProvisioningTemplates(
    request: ProvisioningTemplates.ListProvisioningTemplatesRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListProvisioningTemplatesResponse, ProvisioningTemplates.ListProvisioningTemplatesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/provisioning-templates"),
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
        success: { kind: "json", schema: listProvisioningTemplatesResponseSchema },
        errorFactory: ProvisioningTemplates.ListProvisioningTemplatesError,
      },
      options,
    );
  }

  /**
   * Update Provisioning Template
   *
   * @remarks
   * Updates a provisioning template. Requires permission to access the UpdateProvisioningTemplate
   * action.
   *
   * @returns Success
   *
   * @throws {@link ProvisioningTemplates.UpdateProvisioningTemplateError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateProvisioningTemplate(
    request: ProvisioningTemplates.UpdateProvisioningTemplateRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, ProvisioningTemplates.UpdateProvisioningTemplateError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default("/provisioning-templates/{templateName}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "templateName", value: request.templateName, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => provisioningTemplatesRequestUpdateProvisioningTemplateSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: ProvisioningTemplates.UpdateProvisioningTemplateError,
      },
      options,
    );
  }
}

export namespace ProvisioningTemplates {
  export type CreateProvisioningClaimRequest = {
    /** The name of the provisioning template to use. */
    templateName: string;
  };

  export class CreateProvisioningClaimError extends ApiError {
    declare readonly payload:
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateProvisioningClaimError> = [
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

  export type CreateProvisioningTemplateRequest = {
    body?: ProvisioningTemplatesRequest;
  };

  export class CreateProvisioningTemplateError extends ApiError {
    declare readonly payload:
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"limitExceededException", LimitExceededException>
      | Declared<"resourceAlreadyExistsException", ResourceAlreadyExistsException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateProvisioningTemplateError> = [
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
        on: 401,
        kind: "unauthorizedException",
        decode: { kind: "json", schema: unauthorizedExceptionSchema },
      },
    ];
  }

  export type CreateProvisioningTemplateVersionRequest = {
    /** The name of the provisioning template. */
    templateName: string;
    /** Sets a fleet provision template version as the default version. */
    setAsDefault?: boolean;
    body?: ProvisioningTemplatesVersionsRequest;
  };

  export class CreateProvisioningTemplateVersionError extends ApiError {
    declare readonly payload:
      | Declared<"conflictingResourceUpdateException", ConflictingResourceUpdateException>
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateProvisioningTemplateVersionError> = [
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

  export type DeleteProvisioningTemplateRequest = {
    /** The name of the fleet provision template to delete. */
    templateName: string;
  };

  export class DeleteProvisioningTemplateError extends ApiError {
    declare readonly payload:
      | Declared<"conflictingResourceUpdateException", ConflictingResourceUpdateException>
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteProvisioningTemplateError> = [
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

  export type DeleteProvisioningTemplateVersionRequest = {
    /** The name of the provisioning template version to delete. */
    templateName: string;
    /** The provisioning template version ID to delete. */
    versionId: number;
  };

  export class DeleteProvisioningTemplateVersionError extends ApiError {
    declare readonly payload:
      | Declared<"conflictingResourceUpdateException", ConflictingResourceUpdateException>
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteProvisioningTemplateVersionError> = [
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

  export type DescribeProvisioningTemplateRequest = {
    /** The name of the provisioning template. */
    templateName: string;
  };

  export class DescribeProvisioningTemplateError extends ApiError {
    declare readonly payload:
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeProvisioningTemplateError> = [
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

  export type DescribeProvisioningTemplateVersionRequest = {
    /** The template name. */
    templateName: string;
    /** The provisioning template version ID. */
    versionId: number;
  };

  export class DescribeProvisioningTemplateVersionError extends ApiError {
    declare readonly payload:
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeProvisioningTemplateVersionError> = [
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

  export type ListProvisioningTemplateVersionsRequest = {
    /** The name of the provisioning template. */
    templateName: string;
    /** The maximum number of results to return at one time. */
    maxResults?: number;
    /** A token to retrieve the next set of results. */
    nextToken?: string;
  };

  export class ListProvisioningTemplateVersionsError extends ApiError {
    declare readonly payload:
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListProvisioningTemplateVersionsError> = [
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

  export type ListProvisioningTemplatesRequest = {
    /** The maximum number of results to return at one time. */
    maxResults?: number;
    /** A token to retrieve the next set of results. */
    nextToken?: string;
  };

  export class ListProvisioningTemplatesError extends ApiError {
    declare readonly payload:
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListProvisioningTemplatesError> = [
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

  export type UpdateProvisioningTemplateRequest = {
    /** The name of the provisioning template. */
    templateName: string;
    body?: ProvisioningTemplatesRequestUpdateProvisioningTemplate;
  };

  export class UpdateProvisioningTemplateError extends ApiError {
    declare readonly payload:
      | Declared<"conflictingResourceUpdateException", ConflictingResourceUpdateException>
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateProvisioningTemplateError> = [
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
