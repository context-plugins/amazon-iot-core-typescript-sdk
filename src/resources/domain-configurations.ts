import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  certificateValidationExceptionSchema,
  type CertificateValidationException,
} from "../models/certificate-validation-exception.js";
import {
  createDomainConfigurationResponseSchema,
  type CreateDomainConfigurationResponse,
} from "../models/create-domain-configuration-response.js";
import {
  describeDomainConfigurationResponseSchema,
  type DescribeDomainConfigurationResponse,
} from "../models/describe-domain-configuration-response.js";
import {
  domainConfigurationsRequestUpdateDomainConfigurationSchema,
  type DomainConfigurationsRequestUpdateDomainConfiguration,
} from "../models/domain-configurations-request-update-domain-configuration.js";
import {
  domainConfigurationsRequestSchema,
  type DomainConfigurationsRequest,
} from "../models/domain-configurations-request.js";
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
  listDomainConfigurationsResponseSchema,
  type ListDomainConfigurationsResponse,
} from "../models/list-domain-configurations-response.js";
import {
  resourceAlreadyExistsExceptionSchema,
  type ResourceAlreadyExistsException,
} from "../models/resource-already-exists-exception.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import {
  serviceTypeListDomainConfigurationsSchema,
  type ServiceTypeListDomainConfigurations,
} from "../models/service-type-list-domain-configurations.js";
import {
  serviceUnavailableExceptionSchema,
  type ServiceUnavailableException,
} from "../models/service-unavailable-exception.js";
import { unauthorizedExceptionSchema, type UnauthorizedException } from "../models/unauthorized-exception.js";
import {
  updateDomainConfigurationResponseSchema,
  type UpdateDomainConfigurationResponse,
} from "../models/update-domain-configuration-response.js";
import type { Servers } from "../servers.js";

export class DomainConfigurations {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Domain Configuration
   *
   * @remarks
   * Creates a domain configuration. Requires permission to access the CreateDomainConfiguration
   * action.
   *
   * @returns Success
   *
   * @throws {@link DomainConfigurations.CreateDomainConfigurationError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createDomainConfiguration(
    request: DomainConfigurations.CreateDomainConfigurationRequest,
    options?: RequestOptions,
  ): ApiPromise<CreateDomainConfigurationResponse, DomainConfigurations.CreateDomainConfigurationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/domainConfigurations/{domainConfigurationName}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "domainConfigurationName", value: request.domainConfigurationName, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => domainConfigurationsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createDomainConfigurationResponseSchema },
        errorFactory: DomainConfigurations.CreateDomainConfigurationError,
      },
      options,
    );
  }

  /**
   * Delete Domain Configuration
   *
   * @remarks
   * Deletes the specified domain configuration. Requires permission to access the
   * DeleteDomainConfiguration action.
   *
   * @returns Success
   *
   * @throws {@link DomainConfigurations.DeleteDomainConfigurationError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteDomainConfiguration(
    request: DomainConfigurations.DeleteDomainConfigurationRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, DomainConfigurations.DeleteDomainConfigurationError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/domainConfigurations/{domainConfigurationName}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "domainConfigurationName", value: request.domainConfigurationName, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: DomainConfigurations.DeleteDomainConfigurationError,
      },
      options,
    );
  }

  /**
   * Describe Domain Configuration
   *
   * @remarks
   * Gets summary information about a domain configuration. Requires permission to access the
   * DescribeDomainConfiguration action.
   *
   * @returns Success
   *
   * @throws {@link DomainConfigurations.DescribeDomainConfigurationError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeDomainConfiguration(
    request: DomainConfigurations.DescribeDomainConfigurationRequest,
    options?: RequestOptions,
  ): ApiPromise<DescribeDomainConfigurationResponse, DomainConfigurations.DescribeDomainConfigurationError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/domainConfigurations/{domainConfigurationName}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "domainConfigurationName", value: request.domainConfigurationName, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: describeDomainConfigurationResponseSchema },
        errorFactory: DomainConfigurations.DescribeDomainConfigurationError,
      },
      options,
    );
  }

  /**
   * List Domain Configurations
   *
   * @remarks
   * Gets a list of domain configurations for the user. This list is sorted alphabetically by domain
   * configuration name. Requires permission to access the ListDomainConfigurations action.
   *
   * @returns Success
   *
   * @throws {@link DomainConfigurations.ListDomainConfigurationsError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listDomainConfigurations(
    request: DomainConfigurations.ListDomainConfigurationsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListDomainConfigurationsResponse, DomainConfigurations.ListDomainConfigurationsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/domainConfigurations"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "marker", value: request.marker, schema: s.optional(s.string()) },
          { name: "pageSize", value: request.pageSize, schema: s.optional(s.int()) },
          {
            name: "serviceType",
            value: request.serviceType,
            schema: s.optional(s.lazy(() => serviceTypeListDomainConfigurationsSchema)),
          },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listDomainConfigurationsResponseSchema },
        errorFactory: DomainConfigurations.ListDomainConfigurationsError,
      },
      options,
    );
  }

  /**
   * Update Domain Configuration
   *
   * @remarks
   * Updates values stored in the domain configuration. Domain configurations for default endpoints
   * can't be updated. Requires permission to access the UpdateDomainConfiguration action.
   *
   * @returns Success
   *
   * @throws {@link DomainConfigurations.UpdateDomainConfigurationError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateDomainConfiguration(
    request: DomainConfigurations.UpdateDomainConfigurationRequest,
    options?: RequestOptions,
  ): ApiPromise<UpdateDomainConfigurationResponse, DomainConfigurations.UpdateDomainConfigurationError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/domainConfigurations/{domainConfigurationName}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "domainConfigurationName", value: request.domainConfigurationName, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => domainConfigurationsRequestUpdateDomainConfigurationSchema)),
        },
      },
      {
        success: { kind: "json", schema: updateDomainConfigurationResponseSchema },
        errorFactory: DomainConfigurations.UpdateDomainConfigurationError,
      },
      options,
    );
  }
}

export namespace DomainConfigurations {
  export type CreateDomainConfigurationRequest = {
    /** The name of the domain configuration. This value must be unique to a region. */
    domainConfigurationName: string;
    body?: DomainConfigurationsRequest;
  };

  export class CreateDomainConfigurationError extends ApiError {
    declare readonly payload:
      | Declared<"certificateValidationException", CertificateValidationException>
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"limitExceededException", LimitExceededException>
      | Declared<"resourceAlreadyExistsException", ResourceAlreadyExistsException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateDomainConfigurationError> = [
      {
        on: 400,
        kind: "certificateValidationException",
        decode: { kind: "json", schema: certificateValidationExceptionSchema },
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

  export type DeleteDomainConfigurationRequest = {
    /** The name of the domain configuration to be deleted. */
    domainConfigurationName: string;
  };

  export class DeleteDomainConfigurationError extends ApiError {
    declare readonly payload:
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteDomainConfigurationError> = [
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

  export type DescribeDomainConfigurationRequest = {
    /** The name of the domain configuration. */
    domainConfigurationName: string;
  };

  export class DescribeDomainConfigurationError extends ApiError {
    declare readonly payload:
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeDomainConfigurationError> = [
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

  export type ListDomainConfigurationsRequest = {
    /** The marker for the next set of results. */
    marker?: string;
    /** The result page size. */
    pageSize?: number;
    /** The type of service delivered by the endpoint. */
    serviceType?: ServiceTypeListDomainConfigurations;
  };

  export class ListDomainConfigurationsError extends ApiError {
    declare readonly payload:
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListDomainConfigurationsError> = [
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

  export type UpdateDomainConfigurationRequest = {
    /** The name of the domain configuration to be updated. */
    domainConfigurationName: string;
    body?: DomainConfigurationsRequestUpdateDomainConfiguration;
  };

  export class UpdateDomainConfigurationError extends ApiError {
    declare readonly payload:
      | Declared<"certificateValidationException", CertificateValidationException>
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateDomainConfigurationError> = [
      {
        on: 400,
        kind: "certificateValidationException",
        decode: { kind: "json", schema: certificateValidationExceptionSchema },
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
