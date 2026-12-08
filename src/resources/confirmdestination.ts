import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import * as s from "../core/validation/index.js";
import {
  conflictingResourceUpdateExceptionSchema,
  type ConflictingResourceUpdateException,
} from "../models/conflicting-resource-update-exception.js";
import { internalExceptionSchema, type InternalException } from "../models/internal-exception.js";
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

export class Confirmdestination {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Confirm Topic Rule Destination
   *
   * @remarks
   * Confirms a topic rule destination. When you create a rule requiring a destination, IoT sends a
   * confirmation message to the endpoint or base address you specify. The message includes a token
   * which you pass back when calling ConfirmTopicRuleDestination to confirm that you own or have
   * access to the endpoint. Requires permission to access the ConfirmTopicRuleDestination action.
   *
   * @returns Success
   *
   * @throws {@link Confirmdestination.ConfirmTopicRuleDestinationError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  confirmTopicRuleDestination(
    request: Confirmdestination.ConfirmTopicRuleDestinationRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Confirmdestination.ConfirmTopicRuleDestinationError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/confirmdestination/{confirmationToken+}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "confirmationToken", value: request.confirmationToken, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Confirmdestination.ConfirmTopicRuleDestinationError,
      },
      options,
    );
  }
}

export namespace Confirmdestination {
  export type ConfirmTopicRuleDestinationRequest = {
    /** The token used to confirm ownership or access to the topic rule confirmation URL. */
    confirmationToken: string;
  };

  export class ConfirmTopicRuleDestinationError extends ApiError {
    declare readonly payload:
      | Declared<"conflictingResourceUpdateException", ConflictingResourceUpdateException>
      | Declared<"internalException", InternalException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ConfirmTopicRuleDestinationError> = [
      {
        on: 409,
        kind: "conflictingResourceUpdateException",
        decode: { kind: "json", schema: conflictingResourceUpdateExceptionSchema },
      },
      { on: 500, kind: "internalException", decode: { kind: "json", schema: internalExceptionSchema } },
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
