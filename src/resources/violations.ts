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
  violationsVerificationStateRequestSchema,
  type ViolationsVerificationStateRequest,
} from "../models/violations-verification-state-request.js";
import type { Servers } from "../servers.js";

export class Violations {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Put Verification State On Violation
   *
   * @remarks
   * The IoT Device Defender detect feature will no longer be available to new customers starting
   * August 31, 2026. If you would like to use the detect feature, sign up prior to August 31, 2026.
   * To learn about alternatives to IoT Device Defender detect, see IoT Device Defender detect
   * feature availability change in the IoT Device Defender Developer Guide. There is no change to
   * IoT Device Defender audit availability. Set a verification state and provide a description of
   * that verification state on a violation (detect alarm).
   *
   * @returns Success
   *
   * @throws {@link Violations.PutVerificationStateOnViolationError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  putVerificationStateOnViolation(
    request: Violations.PutVerificationStateOnViolationRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Violations.PutVerificationStateOnViolationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/violations/verification-state/{violationId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "violationId", value: request.violationId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => violationsVerificationStateRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Violations.PutVerificationStateOnViolationError,
      },
      options,
    );
  }
}

export namespace Violations {
  export type PutVerificationStateOnViolationRequest = {
    /** The violation ID. */
    violationId: string;
    body?: ViolationsVerificationStateRequest;
  };

  export class PutVerificationStateOnViolationError extends ApiError {
    declare readonly payload:
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Undeclared;

    static readonly errors: ErrorDecoders<PutVerificationStateOnViolationError> = [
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
    ];
  }
}
