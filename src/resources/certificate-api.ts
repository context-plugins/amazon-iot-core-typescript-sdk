import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  certificateConflictExceptionSchema,
  type CertificateConflictException,
} from "../models/certificate-conflict-exception.js";
import {
  certificateRegisterNoCaRequestSchema,
  type CertificateRegisterNoCaRequest,
} from "../models/certificate-register-no-ca-request.js";
import {
  certificateRegisterRequestSchema,
  type CertificateRegisterRequest,
} from "../models/certificate-register-request.js";
import {
  certificateStateExceptionSchema,
  type CertificateStateException,
} from "../models/certificate-state-exception.js";
import {
  certificateValidationExceptionSchema,
  type CertificateValidationException,
} from "../models/certificate-validation-exception.js";
import {
  internalFailureExceptionSchema,
  type InternalFailureException,
} from "../models/internal-failure-exception.js";
import {
  registerCertificateResponseSchema,
  type RegisterCertificateResponse,
} from "../models/register-certificate-response.js";
import {
  registerCertificateWithoutCaResponseSchema,
  type RegisterCertificateWithoutCaResponse,
} from "../models/register-certificate-without-ca-response.js";
import {
  resourceAlreadyExistsExceptionSchema,
  type ResourceAlreadyExistsException,
} from "../models/resource-already-exists-exception.js";
import {
  serviceUnavailableExceptionSchema,
  type ServiceUnavailableException,
} from "../models/service-unavailable-exception.js";
import { unauthorizedExceptionSchema, type UnauthorizedException } from "../models/unauthorized-exception.js";
import type { Servers } from "../servers.js";

export class CertificateApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Register Certificate
   *
   * @remarks
   * Registers a device certificate with IoT in the same certificate mode as the signing CA. If you
   * have more than one CA certificate that has the same subject field, you must specify the CA
   * certificate that was used to sign the device certificate being registered. Requires permission
   * to access the RegisterCertificate action.
   *
   * @returns Success
   *
   * @throws {@link CertificateApi.RegisterCertificateError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  registerCertificate(
    request: CertificateApi.RegisterCertificateRequest = {},
    options?: RequestOptions,
  ): ApiPromise<RegisterCertificateResponse, CertificateApi.RegisterCertificateError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/certificate/register"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [{ name: "setAsActive", value: request.setAsActive, schema: s.optional(s.boolean()) }],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => certificateRegisterRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: registerCertificateResponseSchema },
        errorFactory: CertificateApi.RegisterCertificateError,
      },
      options,
    );
  }

  /**
   * Register Certificate Without CA
   *
   * @remarks
   * Register a certificate that does not have a certificate authority (CA). For supported
   * certificates, consult Certificate signing algorithms supported by IoT.
   *
   * @returns Success
   *
   * @throws {@link CertificateApi.RegisterCertificateWithoutCaError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  registerCertificateWithoutCa(
    request: CertificateApi.RegisterCertificateWithoutCaRequest = {},
    options?: RequestOptions,
  ): ApiPromise<RegisterCertificateWithoutCaResponse, CertificateApi.RegisterCertificateWithoutCaError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/certificate/register-no-ca"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => certificateRegisterNoCaRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: registerCertificateWithoutCaResponseSchema },
        errorFactory: CertificateApi.RegisterCertificateWithoutCaError,
      },
      options,
    );
  }
}

export namespace CertificateApi {
  export type RegisterCertificateRequest = {
    /**
     * A boolean value that specifies if the certificate is set to active. Valid values: ACTIVE |
     * INACTIVE
     */
    setAsActive?: boolean;
    body?: CertificateRegisterRequest;
  };

  export class RegisterCertificateError extends ApiError {
    declare readonly payload:
      | Declared<"certificateConflictException", CertificateConflictException>
      | Declared<"certificateStateException", CertificateStateException>
      | Declared<"certificateValidationException", CertificateValidationException>
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<RegisterCertificateError> = [
      {
        on: 409,
        kind: "certificateConflictException",
        decode: { kind: "json", schema: certificateConflictExceptionSchema },
      },
      {
        on: 406,
        kind: "certificateStateException",
        decode: { kind: "json", schema: certificateStateExceptionSchema },
      },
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

  export type RegisterCertificateWithoutCaRequest = {
    body?: CertificateRegisterNoCaRequest;
  };

  export class RegisterCertificateWithoutCaError extends ApiError {
    declare readonly payload:
      | Declared<"certificateStateException", CertificateStateException>
      | Declared<"certificateValidationException", CertificateValidationException>
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"resourceAlreadyExistsException", ResourceAlreadyExistsException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<RegisterCertificateWithoutCaError> = [
      {
        on: 406,
        kind: "certificateStateException",
        decode: { kind: "json", schema: certificateStateExceptionSchema },
      },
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
}
