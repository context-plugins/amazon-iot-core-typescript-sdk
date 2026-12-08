import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  internalFailureExceptionSchema,
  type InternalFailureException,
} from "../models/internal-failure-exception.js";
import {
  invalidRequestExceptionSchema,
  type InvalidRequestException,
} from "../models/invalid-request-exception.js";
import {
  rejectCertificateTransferRequestSchema,
  type RejectCertificateTransferRequest,
} from "../models/reject-certificate-transfer-request.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import {
  serviceUnavailableExceptionSchema,
  type ServiceUnavailableException,
} from "../models/service-unavailable-exception.js";
import {
  transferAlreadyCompletedExceptionSchema,
  type TransferAlreadyCompletedException,
} from "../models/transfer-already-completed-exception.js";
import { unauthorizedExceptionSchema, type UnauthorizedException } from "../models/unauthorized-exception.js";
import type { Servers } from "../servers.js";

export class RejectCertificateTransfer {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Reject Certificate Transfer
   *
   * @remarks
   * Rejects a pending certificate transfer. After IoT rejects a certificate transfer, the
   * certificate status changes from PENDING_TRANSFER to INACTIVE. To check for pending certificate
   * transfers, call ListCertificates to enumerate your certificates. This operation can only be
   * called by the transfer destination. After it is called, the certificate will be returned to the
   * source's account in the INACTIVE state. Requires permission to access the
   * RejectCertificateTransfer action.
   *
   * @returns Success
   *
   * @throws {@link RejectCertificateTransfer.RejectCertificateTransferError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  rejectCertificateTransfer(
    request: RejectCertificateTransfer.RejectCertificateTransferRequestParams,
    options?: RequestOptions,
  ): ApiPromise<string, RejectCertificateTransfer.RejectCertificateTransferError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default("/reject-certificate-transfer/{certificateId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "certificateId", value: request.certificateId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => rejectCertificateTransferRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: RejectCertificateTransfer.RejectCertificateTransferError,
      },
      options,
    );
  }
}

export namespace RejectCertificateTransfer {
  export type RejectCertificateTransferRequestParams = {
    /**
     * The ID of the certificate. (The last part of the certificate ARN contains the certificate
     * ID.)
     */
    certificateId: string;
    body?: RejectCertificateTransferRequest;
  };

  export class RejectCertificateTransferError extends ApiError {
    declare readonly payload:
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"transferAlreadyCompletedException", TransferAlreadyCompletedException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<RejectCertificateTransferError> = [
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
        on: 410,
        kind: "transferAlreadyCompletedException",
        decode: { kind: "json", schema: transferAlreadyCompletedExceptionSchema },
      },
      {
        on: 401,
        kind: "unauthorizedException",
        decode: { kind: "json", schema: unauthorizedExceptionSchema },
      },
    ];
  }
}
