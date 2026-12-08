import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  createKeysAndCertificateResponseSchema,
  type CreateKeysAndCertificateResponse,
} from "../models/create-keys-and-certificate-response.js";
import {
  internalFailureExceptionSchema,
  type InternalFailureException,
} from "../models/internal-failure-exception.js";
import {
  invalidRequestExceptionSchema,
  type InvalidRequestException,
} from "../models/invalid-request-exception.js";
import {
  serviceUnavailableExceptionSchema,
  type ServiceUnavailableException,
} from "../models/service-unavailable-exception.js";
import { unauthorizedExceptionSchema, type UnauthorizedException } from "../models/unauthorized-exception.js";
import type { Servers } from "../servers.js";

export class KeysAndCertificate {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Keys And Certificate
   *
   * @remarks
   * Creates a 2048-bit RSA key pair and issues an X.509 certificate using the issued public key.
   * You can also call CreateKeysAndCertificate over MQTT from a device, for more information, see
   * Provisioning MQTT API. Note This is the only time IoT issues the private key for this
   * certificate, so it is important to keep it in a secure location. Requires permission to access
   * the CreateKeysAndCertificate action.
   *
   * @returns Success
   *
   * @throws {@link KeysAndCertificate.CreateKeysAndCertificateError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createKeysAndCertificate(
    request: KeysAndCertificate.CreateKeysAndCertificateRequest = {},
    options?: RequestOptions,
  ): ApiPromise<CreateKeysAndCertificateResponse, KeysAndCertificate.CreateKeysAndCertificateError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/keys-and-certificate"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [{ name: "setAsActive", value: request.setAsActive, schema: s.optional(s.boolean()) }],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: createKeysAndCertificateResponseSchema },
        errorFactory: KeysAndCertificate.CreateKeysAndCertificateError,
      },
      options,
    );
  }
}

export namespace KeysAndCertificate {
  export type CreateKeysAndCertificateRequest = {
    /** Specifies whether the certificate is active. */
    setAsActive?: boolean;
  };

  export class CreateKeysAndCertificateError extends ApiError {
    declare readonly payload:
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateKeysAndCertificateError> = [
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
}
