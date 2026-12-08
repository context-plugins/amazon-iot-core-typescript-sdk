import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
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
  listAuthorizersResponseSchema,
  type ListAuthorizersResponse,
} from "../models/list-authorizers-response.js";
import {
  serviceUnavailableExceptionSchema,
  type ServiceUnavailableException,
} from "../models/service-unavailable-exception.js";
import {
  statusListAuthorizersSchema,
  type StatusListAuthorizers,
} from "../models/status-list-authorizers.js";
import { unauthorizedExceptionSchema, type UnauthorizedException } from "../models/unauthorized-exception.js";
import type { Servers } from "../servers.js";

export class Authorizers {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * List Authorizers
   *
   * @remarks
   * Lists the authorizers registered in your account. Requires permission to access the
   * ListAuthorizers action.
   *
   * @returns Success
   *
   * @throws {@link Authorizers.ListAuthorizers2Error} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listAuthorizers2(
    request: Authorizers.ListAuthorizers2Request = {},
    options?: RequestOptions,
  ): ApiPromise<ListAuthorizersResponse, Authorizers.ListAuthorizers2Error> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/authorizers"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "pageSize", value: request.pageSize, schema: s.optional(s.int()) },
          { name: "marker", value: request.marker, schema: s.optional(s.string()) },
          { name: "isAscendingOrder", value: request.isAscendingOrder, schema: s.optional(s.boolean()) },
          {
            name: "status",
            value: request.status,
            schema: s.optional(s.lazy(() => statusListAuthorizersSchema)),
          },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listAuthorizersResponseSchema },
        errorFactory: Authorizers.ListAuthorizers2Error,
      },
      options,
    );
  }
}

export namespace Authorizers {
  export type ListAuthorizers2Request = {
    /** The maximum number of results to return at one time. */
    pageSize?: number;
    /** A marker used to get the next set of results. */
    marker?: string;
    /** Return the list of authorizers in ascending alphabetical order. */
    isAscendingOrder?: boolean;
    /** The status of the list authorizers request. */
    status?: StatusListAuthorizers;
  };

  export class ListAuthorizers2Error extends ApiError {
    declare readonly payload:
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListAuthorizers2Error> = [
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
