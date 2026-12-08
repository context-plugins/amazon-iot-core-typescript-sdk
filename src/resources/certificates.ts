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
  associateWirelessGatewayWithCertificateResponseSchema,
  type AssociateWirelessGatewayWithCertificateResponse,
} from "../models/associate-wireless-gateway-with-certificate-response.js";
import {
  certificateConflictExceptionSchema,
  type CertificateConflictException,
} from "../models/certificate-conflict-exception.js";
import {
  certificateRegisterNoCaRequestSchema,
  type CertificateRegisterNoCaRequest,
} from "../models/certificate-register-no-ca-request.js";
import {
  certificateRegisterRequestAwsIoTCertificatesApiSchema,
  type CertificateRegisterRequestAwsIoTCertificatesApi,
} from "../models/certificate-register-request-aws-io-tcertificates-api.js";
import {
  certificateStateExceptionSchema,
  type CertificateStateException,
} from "../models/certificate-state-exception.js";
import {
  certificateValidationExceptionSchema,
  type CertificateValidationException,
} from "../models/certificate-validation-exception.js";
import { certificatesRequestSchema, type CertificatesRequest } from "../models/certificates-request.js";
import {
  createCertificateFromCsrResponseSchema,
  type CreateCertificateFromCsrResponse,
} from "../models/create-certificate-from-csr-response.js";
import {
  deleteConflictExceptionSchema,
  type DeleteConflictException,
} from "../models/delete-conflict-exception.js";
import {
  describeCertificateResponseSchema,
  type DescribeCertificateResponse,
} from "../models/describe-certificate-response.js";
import {
  getWirelessGatewayCertificateResponseSchema,
  type GetWirelessGatewayCertificateResponse,
} from "../models/get-wireless-gateway-certificate-response.js";
import {
  internalFailureExceptionSchema,
  type InternalFailureException,
} from "../models/internal-failure-exception.js";
import {
  invalidRequestExceptionSchema,
  type InvalidRequestException,
} from "../models/invalid-request-exception.js";
import {
  listCertificatesResponseSchema,
  type ListCertificatesResponse,
} from "../models/list-certificates-response.js";
import {
  newStatusAwsIoTCertificatesApiSchema,
  type NewStatusAwsIoTCertificatesApi,
} from "../models/new-status-aws-io-tcertificates-api.js";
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
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import {
  serviceUnavailableExceptionSchema,
  type ServiceUnavailableException,
} from "../models/service-unavailable-exception.js";
import { unauthorizedExceptionSchema, type UnauthorizedException } from "../models/unauthorized-exception.js";
import {
  wirelessGatewaysCertificateRequestSchema,
  type WirelessGatewaysCertificateRequest,
} from "../models/wireless-gateways-certificate-request.js";
import type { Servers } from "../servers.js";

export class Certificates {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Associate Wireless Gateway With Certificate
   *
   * @remarks
   * Associates a wireless gateway with a certificate.
   *
   * @returns Success
   *
   * @throws {@link Certificates.AssociateWirelessGatewayWithCertificateError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  associateWirelessGatewayWithCertificate(
    request: Certificates.AssociateWirelessGatewayWithCertificateRequest,
    options?: RequestOptions,
  ): ApiPromise<
    AssociateWirelessGatewayWithCertificateResponse,
    Certificates.AssociateWirelessGatewayWithCertificateError
  > {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.secondary("/wireless-gateways/{Id}/certificate"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "Id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => wirelessGatewaysCertificateRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: associateWirelessGatewayWithCertificateResponseSchema },
        errorFactory: Certificates.AssociateWirelessGatewayWithCertificateError,
      },
      options,
    );
  }

  /**
   * Create Certificate From Csr
   *
   * @remarks
   * Creates an X.509 certificate using the specified certificate signing request. Requires
   * permission to access the CreateCertificateFromCsr action. The CSR must include a public key
   * that is either an RSA key with a length of at least 2048 bits or an ECC key from NIST P-256,
   * NIST P-384, or NIST P-521 curves. For supported certificates, consult Certificate signing
   * algorithms supported by IoT. Reusing the same certificate signing request (CSR) results in a
   * distinct certificate. You can create multiple certificates in a batch by creating a directory,
   * copying multiple .csr files into that directory, and then specifying that directory on the
   * command line. The following commands show how to create a batch of certificates given a batch
   * of CSRs. In the following commands, we assume that a set of CSRs are located inside of the
   * directory my-csr-directory: On Linux and OS X, the command is: $ ls my-csr-directory/ | xargs
   * -I {} aws iot create-certificate-from-csr --certificate-signing-request
   * file://my-csr-directory/{} This command lists all of the CSRs in my-csr-directory and pipes
   * each CSR file name to the aws iot create-certificate-from-csr Amazon Web Services CLI command
   * to create a certificat
   *
   * @returns Success
   *
   * @throws {@link Certificates.CreateCertificateFromCsrError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createCertificateFromCsr(
    request: Certificates.CreateCertificateFromCsrRequest = {},
    options?: RequestOptions,
  ): ApiPromise<CreateCertificateFromCsrResponse, Certificates.CreateCertificateFromCsrError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/certificates"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [{ name: "setAsActive", value: request.setAsActive, schema: s.optional(s.boolean()) }],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => certificatesRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createCertificateFromCsrResponseSchema },
        errorFactory: Certificates.CreateCertificateFromCsrError,
      },
      options,
    );
  }

  /**
   * Delete Certificate
   *
   * @remarks
   * Deletes the specified certificate. A certificate cannot be deleted if it has a policy or IoT
   * thing attached to it or if its status is set to ACTIVE. To delete a certificate, first use the
   * DetachPolicy action to detach all policies. Next, use the UpdateCertificate action to set the
   * certificate to the INACTIVE status. Requires permission to access the DeleteCertificate action.
   *
   * @returns Success
   *
   * @throws {@link Certificates.DeleteCertificateError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteCertificate(
    request: Certificates.DeleteCertificateRequest,
    options?: RequestOptions,
  ): ApiPromise<string, Certificates.DeleteCertificateError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/certificates/{certificateId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "certificateId", value: request.certificateId, schema: s.string() }],
        query: [{ name: "forceDelete", value: request.forceDelete, schema: s.optional(s.boolean()) }],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: Certificates.DeleteCertificateError,
      },
      options,
    );
  }

  /**
   * Describe Certificate
   *
   * @remarks
   * Gets information about the specified certificate. Requires permission to access the
   * DescribeCertificate action.
   *
   * @returns Success
   *
   * @throws {@link Certificates.DescribeCertificateError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeCertificate(
    request: Certificates.DescribeCertificateRequest,
    options?: RequestOptions,
  ): ApiPromise<DescribeCertificateResponse, Certificates.DescribeCertificateError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/certificates/{certificateId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "certificateId", value: request.certificateId, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: describeCertificateResponseSchema },
        errorFactory: Certificates.DescribeCertificateError,
      },
      options,
    );
  }

  /**
   * Disassociate Wireless Gateway From Certificate
   *
   * @remarks
   * Disassociates a wireless gateway from its currently associated certificate.
   *
   * @returns Success
   *
   * @throws {@link Certificates.DisassociateWirelessGatewayFromCertificateError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  disassociateWirelessGatewayFromCertificate(
    request: Certificates.DisassociateWirelessGatewayFromCertificateRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Certificates.DisassociateWirelessGatewayFromCertificateError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.secondary("/wireless-gateways/{Id}/certificate"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "Id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Certificates.DisassociateWirelessGatewayFromCertificateError,
      },
      options,
    );
  }

  /**
   * Get Wireless Gateway Certificate
   *
   * @remarks
   * Gets the ID of the certificate that is currently associated with a wireless gateway.
   *
   * @returns Success
   *
   * @throws {@link Certificates.GetWirelessGatewayCertificateError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getWirelessGatewayCertificate(
    request: Certificates.GetWirelessGatewayCertificateRequest,
    options?: RequestOptions,
  ): ApiPromise<GetWirelessGatewayCertificateResponse, Certificates.GetWirelessGatewayCertificateError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.secondary("/wireless-gateways/{Id}/certificate"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "Id", value: request.id, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getWirelessGatewayCertificateResponseSchema },
        errorFactory: Certificates.GetWirelessGatewayCertificateError,
      },
      options,
    );
  }

  /**
   * List Certificates
   *
   * @remarks
   * Lists the certificates registered in your Amazon Web Services account. The results are
   * paginated with a default page size of 25. You can use the returned marker to retrieve
   * additional results. Requires permission to access the ListCertificates action.
   *
   * @returns Success
   *
   * @throws {@link Certificates.ListCertificatesError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listCertificates(
    request: Certificates.ListCertificatesRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListCertificatesResponse, Certificates.ListCertificatesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/certificates"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "pageSize", value: request.pageSize, schema: s.optional(s.int()) },
          { name: "marker", value: request.marker, schema: s.optional(s.string()) },
          { name: "isAscendingOrder", value: request.isAscendingOrder, schema: s.optional(s.boolean()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listCertificatesResponseSchema },
        errorFactory: Certificates.ListCertificatesError,
      },
      options,
    );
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
   * @throws {@link Certificates.RegisterCertificate2Error} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  registerCertificate2(
    request: Certificates.RegisterCertificate2Request = {},
    options?: RequestOptions,
  ): ApiPromise<RegisterCertificateResponse, Certificates.RegisterCertificate2Error> {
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
          schema: s.optional(s.lazy(() => certificateRegisterRequestAwsIoTCertificatesApiSchema)),
        },
      },
      {
        success: { kind: "json", schema: registerCertificateResponseSchema },
        errorFactory: Certificates.RegisterCertificate2Error,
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
   * @throws {@link Certificates.RegisterCertificateWithoutCa2Error} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  registerCertificateWithoutCa2(
    request: Certificates.RegisterCertificateWithoutCa2Request = {},
    options?: RequestOptions,
  ): ApiPromise<RegisterCertificateWithoutCaResponse, Certificates.RegisterCertificateWithoutCa2Error> {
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
        errorFactory: Certificates.RegisterCertificateWithoutCa2Error,
      },
      options,
    );
  }

  /**
   * Update Certificate
   *
   * @remarks
   * Updates the status of the specified certificate. This operation is idempotent. Requires
   * permission to access the UpdateCertificate action. Certificates must be in the ACTIVE state to
   * authenticate devices that use a certificate to connect to IoT. Within a few minutes of updating
   * a certificate from the ACTIVE state to any other state, IoT disconnects all devices that used
   * that certificate to connect. Devices cannot use a certificate that is not in the ACTIVE state
   * to reconnect.
   *
   * @returns Success
   *
   * @throws {@link Certificates.UpdateCertificateError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateCertificate(
    request: Certificates.UpdateCertificateRequest,
    options?: RequestOptions,
  ): ApiPromise<string, Certificates.UpdateCertificateError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/certificates/{certificateId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "certificateId", value: request.certificateId, schema: s.string() }],
        query: [
          { name: "newStatus", value: request.newStatus, schema: newStatusAwsIoTCertificatesApiSchema },
        ],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: Certificates.UpdateCertificateError,
      },
      options,
    );
  }
}

export namespace Certificates {
  export type AssociateWirelessGatewayWithCertificateRequest = {
    /** The ID of the resource to update. */
    id: string;
    body?: WirelessGatewaysCertificateRequest;
  };

  export class AssociateWirelessGatewayWithCertificateError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"apiIotwirelessConflictException", ApiIotwirelessConflictException>
      | Declared<"apiIotwirelessInternalServerException", ApiIotwirelessInternalServerException>
      | Declared<"apiIotwirelessResourceNotFoundException", ApiIotwirelessResourceNotFoundException>
      | Declared<"apiIotwirelessThrottlingException", ApiIotwirelessThrottlingException>
      | Declared<"apiIotwirelessValidationException", ApiIotwirelessValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<AssociateWirelessGatewayWithCertificateError> = [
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

  export type CreateCertificateFromCsrRequest = {
    /** Specifies whether the certificate is active. */
    setAsActive?: boolean;
    body?: CertificatesRequest;
  };

  export class CreateCertificateFromCsrError extends ApiError {
    declare readonly payload:
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateCertificateFromCsrError> = [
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

  export type DeleteCertificateRequest = {
    /**
     * The ID of the certificate. (The last part of the certificate ARN contains the certificate
     * ID.)
     */
    certificateId: string;
    /**
     * Forces the deletion of a certificate if it is inactive and is not attached to an IoT thing.
     */
    forceDelete?: boolean;
  };

  export class DeleteCertificateError extends ApiError {
    declare readonly payload:
      | Declared<"certificateStateException", CertificateStateException>
      | Declared<"deleteConflictException", DeleteConflictException>
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteCertificateError> = [
      {
        on: 406,
        kind: "certificateStateException",
        decode: { kind: "json", schema: certificateStateExceptionSchema },
      },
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

  export type DescribeCertificateRequest = {
    /**
     * The ID of the certificate. (The last part of the certificate ARN contains the certificate
     * ID.)
     */
    certificateId: string;
  };

  export class DescribeCertificateError extends ApiError {
    declare readonly payload:
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeCertificateError> = [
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

  export type DisassociateWirelessGatewayFromCertificateRequest = {
    /** The ID of the resource to update. */
    id: string;
  };

  export class DisassociateWirelessGatewayFromCertificateError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"apiIotwirelessInternalServerException", ApiIotwirelessInternalServerException>
      | Declared<"apiIotwirelessResourceNotFoundException", ApiIotwirelessResourceNotFoundException>
      | Declared<"apiIotwirelessThrottlingException", ApiIotwirelessThrottlingException>
      | Declared<"apiIotwirelessValidationException", ApiIotwirelessValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DisassociateWirelessGatewayFromCertificateError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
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

  export type GetWirelessGatewayCertificateRequest = {
    /** The ID of the resource to get. */
    id: string;
  };

  export class GetWirelessGatewayCertificateError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"apiIotwirelessInternalServerException", ApiIotwirelessInternalServerException>
      | Declared<"apiIotwirelessResourceNotFoundException", ApiIotwirelessResourceNotFoundException>
      | Declared<"apiIotwirelessThrottlingException", ApiIotwirelessThrottlingException>
      | Declared<"apiIotwirelessValidationException", ApiIotwirelessValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetWirelessGatewayCertificateError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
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

  export type ListCertificatesRequest = {
    /** The result page size. */
    pageSize?: number;
    /** The marker for the next set of results. */
    marker?: string;
    /**
     * Specifies the order for results. If True, the results are returned in ascending order, based
     * on the creation date.
     */
    isAscendingOrder?: boolean;
  };

  export class ListCertificatesError extends ApiError {
    declare readonly payload:
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListCertificatesError> = [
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

  export type RegisterCertificate2Request = {
    /**
     * A boolean value that specifies if the certificate is set to active. Valid values: ACTIVE |
     * INACTIVE
     */
    setAsActive?: boolean;
    body?: CertificateRegisterRequestAwsIoTCertificatesApi;
  };

  export class RegisterCertificate2Error extends ApiError {
    declare readonly payload:
      | Declared<"certificateConflictException", CertificateConflictException>
      | Declared<"certificateStateException", CertificateStateException>
      | Declared<"certificateValidationException", CertificateValidationException>
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<RegisterCertificate2Error> = [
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

  export type RegisterCertificateWithoutCa2Request = {
    body?: CertificateRegisterNoCaRequest;
  };

  export class RegisterCertificateWithoutCa2Error extends ApiError {
    declare readonly payload:
      | Declared<"certificateStateException", CertificateStateException>
      | Declared<"certificateValidationException", CertificateValidationException>
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"resourceAlreadyExistsException", ResourceAlreadyExistsException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<RegisterCertificateWithoutCa2Error> = [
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

  export type UpdateCertificateRequest = {
    /**
     * The ID of the certificate. (The last part of the certificate ARN contains the certificate
     * ID.)
     */
    certificateId: string;
    /**
     * The new status. Note: Setting the status to PENDING_TRANSFER or PENDING_ACTIVATION will
     * result in an exception being thrown. PENDING_TRANSFER and PENDING_ACTIVATION are statuses
     * used internally by IoT. They are not intended for developer use. Note: The status value
     * REGISTER_INACTIVE is deprecated and should not be used.
     */
    newStatus: NewStatusAwsIoTCertificatesApi;
  };

  export class UpdateCertificateError extends ApiError {
    declare readonly payload:
      | Declared<"certificateStateException", CertificateStateException>
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateCertificateError> = [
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
}
