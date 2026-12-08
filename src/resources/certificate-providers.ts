import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  certificateProvidersRequestUpdateCertificateProviderSchema,
  type CertificateProvidersRequestUpdateCertificateProvider,
} from "../models/certificate-providers-request-update-certificate-provider.js";
import {
  certificateProvidersRequestSchema,
  type CertificateProvidersRequest,
} from "../models/certificate-providers-request.js";
import {
  createCertificateProviderResponseSchema,
  type CreateCertificateProviderResponse,
} from "../models/create-certificate-provider-response.js";
import {
  deleteConflictExceptionSchema,
  type DeleteConflictException,
} from "../models/delete-conflict-exception.js";
import {
  describeCertificateProviderResponseSchema,
  type DescribeCertificateProviderResponse,
} from "../models/describe-certificate-provider-response.js";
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
  listCertificateProvidersResponseSchema,
  type ListCertificateProvidersResponse,
} from "../models/list-certificate-providers-response.js";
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
  updateCertificateProviderResponseSchema,
  type UpdateCertificateProviderResponse,
} from "../models/update-certificate-provider-response.js";
import type { Servers } from "../servers.js";

export class CertificateProviders {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Certificate Provider
   *
   * @remarks
   * Creates an Amazon Web Services IoT Core certificate provider. You can use Amazon Web Services
   * IoT Core certificate provider to customize how to sign a certificate signing request (CSR) in
   * IoT fleet provisioning. For more information, see Customizing certificate signing using Amazon
   * Web Services IoT Core certificate provider from Amazon Web Services IoT Core Developer Guide.
   * Requires permission to access the CreateCertificateProvider action. After you create a
   * certificate provider, the behavior of CreateCertificateFromCsr API for fleet provisioning will
   * change and all API calls to CreateCertificateFromCsr will invoke the certificate provider to
   * create the certificates. It can take up to a few minutes for this behavior to change after a
   * certificate provider is created.
   *
   * @returns Success
   *
   * @throws {@link CertificateProviders.CreateCertificateProviderError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createCertificateProvider(
    request: CertificateProviders.CreateCertificateProviderRequest,
    options?: RequestOptions,
  ): ApiPromise<CreateCertificateProviderResponse, CertificateProviders.CreateCertificateProviderError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/certificate-providers/{certificateProviderName}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "certificateProviderName", value: request.certificateProviderName, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => certificateProvidersRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createCertificateProviderResponseSchema },
        errorFactory: CertificateProviders.CreateCertificateProviderError,
      },
      options,
    );
  }

  /**
   * Delete Certificate Provider
   *
   * @remarks
   * Deletes a certificate provider. Requires permission to access the DeleteCertificateProvider
   * action. If you delete the certificate provider resource, the behavior of
   * CreateCertificateFromCsr will resume, and IoT will create certificates signed by IoT from a
   * certificate signing request (CSR).
   *
   * @returns Success
   *
   * @throws {@link CertificateProviders.DeleteCertificateProviderError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteCertificateProvider(
    request: CertificateProviders.DeleteCertificateProviderRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, CertificateProviders.DeleteCertificateProviderError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/certificate-providers/{certificateProviderName}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "certificateProviderName", value: request.certificateProviderName, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: CertificateProviders.DeleteCertificateProviderError,
      },
      options,
    );
  }

  /**
   * Describe Certificate Provider
   *
   * @remarks
   * Describes a certificate provider. Requires permission to access the DescribeCertificateProvider
   * action.
   *
   * @returns Success
   *
   * @throws {@link CertificateProviders.DescribeCertificateProviderError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeCertificateProvider(
    request: CertificateProviders.DescribeCertificateProviderRequest,
    options?: RequestOptions,
  ): ApiPromise<DescribeCertificateProviderResponse, CertificateProviders.DescribeCertificateProviderError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/certificate-providers/{certificateProviderName}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "certificateProviderName", value: request.certificateProviderName, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: describeCertificateProviderResponseSchema },
        errorFactory: CertificateProviders.DescribeCertificateProviderError,
      },
      options,
    );
  }

  /**
   * List Certificate Providers
   *
   * @remarks
   * Lists all your certificate providers in your Amazon Web Services account. Requires permission
   * to access the ListCertificateProviders action.
   *
   * @returns Success
   *
   * @throws {@link CertificateProviders.ListCertificateProvidersError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listCertificateProviders(
    request: CertificateProviders.ListCertificateProvidersRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListCertificateProvidersResponse, CertificateProviders.ListCertificateProvidersError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/certificate-providers"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "isAscendingOrder", value: request.isAscendingOrder, schema: s.optional(s.boolean()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listCertificateProvidersResponseSchema },
        errorFactory: CertificateProviders.ListCertificateProvidersError,
      },
      options,
    );
  }

  /**
   * Update Certificate Provider
   *
   * @remarks
   * Updates a certificate provider. Requires permission to access the UpdateCertificateProvider
   * action.
   *
   * @returns Success
   *
   * @throws {@link CertificateProviders.UpdateCertificateProviderError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateCertificateProvider(
    request: CertificateProviders.UpdateCertificateProviderRequest,
    options?: RequestOptions,
  ): ApiPromise<UpdateCertificateProviderResponse, CertificateProviders.UpdateCertificateProviderError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/certificate-providers/{certificateProviderName}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "certificateProviderName", value: request.certificateProviderName, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => certificateProvidersRequestUpdateCertificateProviderSchema)),
        },
      },
      {
        success: { kind: "json", schema: updateCertificateProviderResponseSchema },
        errorFactory: CertificateProviders.UpdateCertificateProviderError,
      },
      options,
    );
  }
}

export namespace CertificateProviders {
  export type CreateCertificateProviderRequest = {
    /** The name of the certificate provider. */
    certificateProviderName: string;
    body?: CertificateProvidersRequest;
  };

  export class CreateCertificateProviderError extends ApiError {
    declare readonly payload:
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"limitExceededException", LimitExceededException>
      | Declared<"resourceAlreadyExistsException", ResourceAlreadyExistsException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateCertificateProviderError> = [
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

  export type DeleteCertificateProviderRequest = {
    /** The name of the certificate provider. */
    certificateProviderName: string;
  };

  export class DeleteCertificateProviderError extends ApiError {
    declare readonly payload:
      | Declared<"deleteConflictException", DeleteConflictException>
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteCertificateProviderError> = [
      {
        on: 409,
        kind: "deleteConflictException",
        decode: { kind: "json", schema: deleteConflictExceptionSchema },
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

  export type DescribeCertificateProviderRequest = {
    /** The name of the certificate provider. */
    certificateProviderName: string;
  };

  export class DescribeCertificateProviderError extends ApiError {
    declare readonly payload:
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeCertificateProviderError> = [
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

  export type ListCertificateProvidersRequest = {
    /** The token for the next set of results, or null if there are no more results. */
    nextToken?: string;
    /** Returns the list of certificate providers in ascending alphabetical order. */
    isAscendingOrder?: boolean;
  };

  export class ListCertificateProvidersError extends ApiError {
    declare readonly payload:
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListCertificateProvidersError> = [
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

  export type UpdateCertificateProviderRequest = {
    /** The name of the certificate provider. */
    certificateProviderName: string;
    body?: CertificateProvidersRequestUpdateCertificateProvider;
  };

  export class UpdateCertificateProviderError extends ApiError {
    declare readonly payload:
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateCertificateProviderError> = [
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
}
