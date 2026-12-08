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

export class CacertificateApi {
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
   * @throws {@link CacertificateApi.DeleteCaCertificateError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteCaCertificate(
    request: CacertificateApi.DeleteCaCertificateRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, CacertificateApi.DeleteCaCertificateError> {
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
        errorFactory: CacertificateApi.DeleteCaCertificateError,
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
   * @throws {@link CacertificateApi.DescribeCaCertificateError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeCaCertificate(
    request: CacertificateApi.DescribeCaCertificateRequest,
    options?: RequestOptions,
  ): ApiPromise<DescribeCaCertificateResponse, CacertificateApi.DescribeCaCertificateError> {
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
        errorFactory: CacertificateApi.DescribeCaCertificateError,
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
   * @throws {@link CacertificateApi.RegisterCaCertificateError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  registerCaCertificate(
    request: CacertificateApi.RegisterCaCertificateRequest = {},
    options?: RequestOptions,
  ): ApiPromise<RegisterCaCertificateResponse, CacertificateApi.RegisterCaCertificateError> {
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
        errorFactory: CacertificateApi.RegisterCaCertificateError,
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
   * @throws {@link CacertificateApi.UpdateCaCertificateError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateCaCertificate(
    request: CacertificateApi.UpdateCaCertificateRequest,
    options?: RequestOptions,
  ): ApiPromise<string, CacertificateApi.UpdateCaCertificateError> {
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
        errorFactory: CacertificateApi.UpdateCaCertificateError,
      },
      options,
    );
  }
}

export namespace CacertificateApi {
  export type DeleteCaCertificateRequest = {
    /**
     * The ID of the certificate to delete. (The last part of the certificate ARN contains the
     * certificate ID.)
     */
    certificateId: string;
  };

  export class DeleteCaCertificateError extends ApiError {
    declare readonly payload:
      | Declared<"certificateStateException", CertificateStateException>
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteCaCertificateError> = [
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

  export type DescribeCaCertificateRequest = {
    /** The CA certificate identifier. */
    certificateId: string;
  };

  export class DescribeCaCertificateError extends ApiError {
    declare readonly payload:
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeCaCertificateError> = [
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

  export type RegisterCaCertificateRequest = {
    /**
     * A boolean value that specifies if the CA certificate is set to active. Valid values: ACTIVE |
     * INACTIVE
     */
    setAsActive?: boolean;
    /** Allows this CA certificate to be used for auto registration of device certificates. */
    allowAutoRegistration?: boolean;
    body?: CacertificateRequestRegisterCaCertificate;
  };

  export class RegisterCaCertificateError extends ApiError {
    declare readonly payload:
      | Declared<"certificateValidationException", CertificateValidationException>
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"limitExceededException", LimitExceededException>
      | Declared<"resourceAlreadyExistsException", ResourceAlreadyExistsException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<RegisterCaCertificateError> = [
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

  export type UpdateCaCertificateRequest = {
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

  export class UpdateCaCertificateError extends ApiError {
    declare readonly payload:
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateCaCertificateError> = [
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
