import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  certificateStateExceptionSchema,
  type CertificateStateException,
} from "../models/certificate-state-exception.js";
import {
  internalFailureExceptionSchema,
  type InternalFailureException,
} from "../models/internal-failure-exception.js";
import {
  invalidRequestExceptionSchema,
  type InvalidRequestException,
} from "../models/invalid-request-exception.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import {
  serviceUnavailableExceptionSchema,
  type ServiceUnavailableException,
} from "../models/service-unavailable-exception.js";
import {
  transferCertificateRequestSchema,
  type TransferCertificateRequest,
} from "../models/transfer-certificate-request.js";
import {
  transferCertificateResponseSchema,
  type TransferCertificateResponse,
} from "../models/transfer-certificate-response.js";
import {
  transferConflictExceptionSchema,
  type TransferConflictException,
} from "../models/transfer-conflict-exception.js";
import { unauthorizedExceptionSchema, type UnauthorizedException } from "../models/unauthorized-exception.js";
import type { Servers } from "../servers.js";

export class TransferCertificate {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Transfer Certificate
   *
   * @remarks
   * Transfers the specified certificate to the specified Amazon Web Services account. Requires
   * permission to access the TransferCertificate action. You can cancel the transfer until it is
   * accepted by the recipient. No notification is sent to the transfer destination's account. The
   * caller is responsible for notifying the transfer target. The certificate being transferred must
   * not be in the ACTIVE state. You can use the UpdateCertificate action to deactivate it. The
   * certificate must not have any policies attached to it. You can use the DetachPolicy action to
   * detach them. Customer managed key behavior: When you use a customer managed key to encrypt your
   * data and then transfer the certificate to a customer in a different account using the
   * TransferCertificate operation, the certificates will no longer be encrypted by their customer
   * managed key configuration. During the transfer process, certificates are encrypted using Amazon
   * Web Services IoT Core owned keys. While a certificate is in the PENDING_TRANSFER state, it's
   * always protected by Amazon Web Services IoT Core owned keys, regardless of the customer managed
   * key configuration of either the source or destination account. Once the transfer
   *
   * @returns Success
   *
   * @throws {@link TransferCertificate.TransferCertificateError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  transferCertificate(
    request: TransferCertificate.TransferCertificateRequestParams,
    options?: RequestOptions,
  ): ApiPromise<TransferCertificateResponse, TransferCertificate.TransferCertificateError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default("/transfer-certificate/{certificateId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "certificateId", value: request.certificateId, schema: s.string() }],
        query: [{ name: "targetAwsAccount", value: request.targetAwsAccount, schema: s.string() }],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => transferCertificateRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: transferCertificateResponseSchema },
        errorFactory: TransferCertificate.TransferCertificateError,
      },
      options,
    );
  }
}

export namespace TransferCertificate {
  export type TransferCertificateRequestParams = {
    /**
     * The ID of the certificate. (The last part of the certificate ARN contains the certificate
     * ID.)
     */
    certificateId: string;
    /** The Amazon Web Services account. */
    targetAwsAccount: string;
    body?: TransferCertificateRequest;
  };

  export class TransferCertificateError extends ApiError {
    declare readonly payload:
      | Declared<"certificateStateException", CertificateStateException>
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"transferConflictException", TransferConflictException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<TransferCertificateError> = [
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
        on: 409,
        kind: "transferConflictException",
        decode: { kind: "json", schema: transferConflictExceptionSchema },
      },
      {
        on: 401,
        kind: "unauthorizedException",
        decode: { kind: "json", schema: unauthorizedExceptionSchema },
      },
    ];
  }
}
