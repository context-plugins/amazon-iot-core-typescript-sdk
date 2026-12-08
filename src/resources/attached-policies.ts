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
  limitExceededExceptionSchema,
  type LimitExceededException,
} from "../models/limit-exceeded-exception.js";
import {
  listAttachedPoliciesResponseSchema,
  type ListAttachedPoliciesResponse,
} from "../models/list-attached-policies-response.js";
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

export class AttachedPolicies {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * List Attached Policies
   *
   * @remarks
   * Lists the policies attached to the specified thing group. Requires permission to access the
   * ListAttachedPolicies action.
   *
   * @returns Success
   *
   * @throws {@link AttachedPolicies.ListAttachedPoliciesError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listAttachedPolicies(
    request: AttachedPolicies.ListAttachedPoliciesRequest,
    options?: RequestOptions,
  ): ApiPromise<ListAttachedPoliciesResponse, AttachedPolicies.ListAttachedPoliciesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/attached-policies/{target}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "target", value: request.target, schema: s.string() }],
        query: [
          { name: "recursive", value: request.recursive, schema: s.optional(s.boolean()) },
          { name: "marker", value: request.marker, schema: s.optional(s.string()) },
          { name: "pageSize", value: request.pageSize, schema: s.optional(s.int()) },
        ],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listAttachedPoliciesResponseSchema },
        errorFactory: AttachedPolicies.ListAttachedPoliciesError,
      },
      options,
    );
  }
}

export namespace AttachedPolicies {
  export type ListAttachedPoliciesRequest = {
    /**
     * The group or principal for which the policies will be listed. Valid principals are
     * CertificateArn (arn:aws:iot:region:accountId:cert/certificateId), thingGroupArn
     * (arn:aws:iot:region:accountId:thinggroup/groupName) and CognitoId (region:id).
     */
    target: string;
    /** When true, recursively list attached policies. */
    recursive?: boolean;
    /** The token to retrieve the next set of results. */
    marker?: string;
    /** The maximum number of results to be returned per request. */
    pageSize?: number;
  };

  export class ListAttachedPoliciesError extends ApiError {
    declare readonly payload:
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"limitExceededException", LimitExceededException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListAttachedPoliciesError> = [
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
        on: 410,
        kind: "limitExceededException",
        decode: { kind: "json", schema: limitExceededExceptionSchema },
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
