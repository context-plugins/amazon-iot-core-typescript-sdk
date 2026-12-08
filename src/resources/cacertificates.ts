import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  cacertificateRequestRegisterCaCertificateSchema,
  type CacertificateRequestRegisterCaCertificate,
} from "../models/cacertificate-request-register-ca-certificate.js";
import { cacertificateRequestSchema, type CacertificateRequest } from "../models/cacertificate-request.js";
import {
  certificateStateExceptionSchema,
  type CertificateStateException,
} from "../models/certificate-state-exception.js";
import {
  certificateValidationExceptionSchema,
  type CertificateValidationException,
} from "../models/certificate-validation-exception.js";
import {
  describeCaCertificateResponseSchema,
  type DescribeCaCertificateResponse,
} from "../models/describe-ca-certificate-response.js";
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
  listCaCertificatesResponseSchema,
  type ListCaCertificatesResponse,
} from "../models/list-ca-certificates-response.js";
import {
  newAutoRegistrationStatusSchema,
  type NewAutoRegistrationStatus,
} from "../models/new-auto-registration-status.js";
import { newStatusSchema, type NewStatus } from "../models/new-status.js";
import {
  registerCaCertificateResponseSchema,
  type RegisterCaCertificateResponse,
} from "../models/register-ca-certificate-response.js";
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

export class Cacertificates {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Delete CACertificate
   *
   * @remarks
   * Deletes a registered CA certificate. Requires permission to access the DeleteCACertificate
   * action.
   *
   * @returns Success
   *
   * @throws {@link Cacertificates.DeleteCaCertificate2Error} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteCaCertificate2(
    request: Cacertificates.DeleteCaCertificate2Request,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Cacertificates.DeleteCaCertificate2Error> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/cacertificate/{certificateId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "certificateId", value: request.certificateId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Cacertificates.DeleteCaCertificate2Error,
      },
      options,
    );
  }

  /**
   * Describe CACertificate
   *
   * @remarks
   * Describes a registered CA certificate. Requires permission to access the DescribeCACertificate
   * action.
   *
   * @returns Success
   *
   * @throws {@link Cacertificates.DescribeCaCertificate2Error} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeCaCertificate2(
    request: Cacertificates.DescribeCaCertificate2Request,
    options?: RequestOptions,
  ): ApiPromise<DescribeCaCertificateResponse, Cacertificates.DescribeCaCertificate2Error> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/cacertificate/{certificateId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "certificateId", value: request.certificateId, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: describeCaCertificateResponseSchema },
        errorFactory: Cacertificates.DescribeCaCertificate2Error,
      },
      options,
    );
  }

  /**
   * List CACertificates
   *
   * @remarks
   * Lists the CA certificates registered for your Amazon Web Services account. The results are
   * paginated with a default page size of 25. You can use the returned marker to retrieve
   * additional results. Requires permission to access the ListCACertificates action.
   *
   * @returns Success
   *
   * @throws {@link Cacertificates.ListCaCertificatesError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listCaCertificates(
    request: Cacertificates.ListCaCertificatesRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListCaCertificatesResponse, Cacertificates.ListCaCertificatesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/cacertificates"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "pageSize", value: request.pageSize, schema: s.optional(s.int()) },
          { name: "marker", value: request.marker, schema: s.optional(s.string()) },
          { name: "isAscendingOrder", value: request.isAscendingOrder, schema: s.optional(s.boolean()) },
          { name: "templateName", value: request.templateName, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listCaCertificatesResponseSchema },
        errorFactory: Cacertificates.ListCaCertificatesError,
      },
      options,
    );
  }

  /**
   * Register CACertificate
   *
   * @remarks
   * Registers a CA certificate with Amazon Web Services IoT Core. There is no limit to the number
   * of CA certificates you can register in your Amazon Web Services account. You can register up to
   * 10 CA certificates with the same CA subject field per Amazon Web Services account. Requires
   * permission to access the RegisterCACertificate action.
   *
   * @returns Success
   *
   * @throws {@link Cacertificates.RegisterCaCertificate2Error} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  registerCaCertificate2(
    request: Cacertificates.RegisterCaCertificate2Request = {},
    options?: RequestOptions,
  ): ApiPromise<RegisterCaCertificateResponse, Cacertificates.RegisterCaCertificate2Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/cacertificate"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "setAsActive", value: request.setAsActive, schema: s.optional(s.boolean()) },
          {
            name: "allowAutoRegistration",
            value: request.allowAutoRegistration,
            schema: s.optional(s.boolean()),
          },
        ],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => cacertificateRequestRegisterCaCertificateSchema)),
        },
      },
      {
        success: { kind: "json", schema: registerCaCertificateResponseSchema },
        errorFactory: Cacertificates.RegisterCaCertificate2Error,
      },
      options,
    );
  }

  /**
   * Update CACertificate
   *
   * @remarks
   * Updates a registered CA certificate. Requires permission to access the UpdateCACertificate
   * action.
   *
   * @returns Success
   *
   * @throws {@link Cacertificates.UpdateCaCertificate2Error} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateCaCertificate2(
    request: Cacertificates.UpdateCaCertificate2Request,
    options?: RequestOptions,
  ): ApiPromise<string, Cacertificates.UpdateCaCertificate2Error> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/cacertificate/{certificateId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "certificateId", value: request.certificateId, schema: s.string() }],
        query: [
          { name: "newStatus", value: request.newStatus, schema: s.optional(s.lazy(() => newStatusSchema)) },
          {
            name: "newAutoRegistrationStatus",
            value: request.newAutoRegistrationStatus,
            schema: s.optional(s.lazy(() => newAutoRegistrationStatusSchema)),
          },
        ],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => cacertificateRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: Cacertificates.UpdateCaCertificate2Error,
      },
      options,
    );
  }
}

export namespace Cacertificates {
  export type DeleteCaCertificate2Request = {
    /**
     * The ID of the certificate to delete. (The last part of the certificate ARN contains the
     * certificate ID.)
     */
    certificateId: string;
  };

  export class DeleteCaCertificate2Error extends ApiError {
    declare readonly payload:
      | Declared<"certificateStateException", CertificateStateException>
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteCaCertificate2Error> = [
      {
        on: 406,
        kind: "certificateStateException",
        decode: { kind: "json", schema: certificateStateExceptionSchema },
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

  export type DescribeCaCertificate2Request = {
    /** The CA certificate identifier. */
    certificateId: string;
  };

  export class DescribeCaCertificate2Error extends ApiError {
    declare readonly payload:
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeCaCertificate2Error> = [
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

  export type ListCaCertificatesRequest = {
    /** The result page size. */
    pageSize?: number;
    /** The marker for the next set of results. */
    marker?: string;
    /** Determines the order of the results. */
    isAscendingOrder?: boolean;
    /** The name of the provisioning template. */
    templateName?: string;
  };

  export class ListCaCertificatesError extends ApiError {
    declare readonly payload:
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListCaCertificatesError> = [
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

  export type RegisterCaCertificate2Request = {
    /**
     * A boolean value that specifies if the CA certificate is set to active. Valid values: ACTIVE |
     * INACTIVE
     */
    setAsActive?: boolean;
    /** Allows this CA certificate to be used for auto registration of device certificates. */
    allowAutoRegistration?: boolean;
    body?: CacertificateRequestRegisterCaCertificate;
  };

  export class RegisterCaCertificate2Error extends ApiError {
    declare readonly payload:
      | Declared<"certificateValidationException", CertificateValidationException>
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"limitExceededException", LimitExceededException>
      | Declared<"resourceAlreadyExistsException", ResourceAlreadyExistsException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<RegisterCaCertificate2Error> = [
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

  export type UpdateCaCertificate2Request = {
    /** The CA certificate identifier. */
    certificateId: string;
    /**
     * The updated status of the CA certificate. Note: The status value REGISTER_INACTIVE is
     * deprecated and should not be used.
     */
    newStatus?: NewStatus;
    /** The new value for the auto registration status. Valid values are: "ENABLE" or "DISABLE". */
    newAutoRegistrationStatus?: NewAutoRegistrationStatus;
    body?: CacertificateRequest;
  };

  export class UpdateCaCertificate2Error extends ApiError {
    declare readonly payload:
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateCaCertificate2Error> = [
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
