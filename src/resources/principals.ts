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
  listPrincipalThingsResponseSchema,
  type ListPrincipalThingsResponse,
} from "../models/list-principal-things-response.js";
import {
  listPrincipalThingsV2ResponseSchema,
  type ListPrincipalThingsV2Response,
} from "../models/list-principal-things-v2-response.js";
import {
  listThingPrincipalsResponseSchema,
  type ListThingPrincipalsResponse,
} from "../models/list-thing-principals-response.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import {
  serviceUnavailableExceptionSchema,
  type ServiceUnavailableException,
} from "../models/service-unavailable-exception.js";
import {
  thingPrincipalTypeVariantDzwnerSchema,
  type ThingPrincipalTypeVariantDzwner,
} from "../models/thing-principal-type-variant-dzwner.js";
import { unauthorizedExceptionSchema, type UnauthorizedException } from "../models/unauthorized-exception.js";
import type { Servers } from "../servers.js";

export class Principals {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Attach Thing Principal
   *
   * @remarks
   * Attaches the specified principal to the specified thing. A principal can be X.509 certificates,
   * Amazon Cognito identities or federated identities. Requires permission to access the
   * AttachThingPrincipal action.
   *
   * @returns Success
   *
   * @throws {@link Principals.AttachThingPrincipalError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  attachThingPrincipal(
    request: Principals.AttachThingPrincipalRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Principals.AttachThingPrincipalError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/things/{thingName}/principals"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "thingName", value: request.thingName, schema: s.string() }],
        query: [
          {
            name: "thingPrincipalType",
            value: request.thingPrincipalType,
            schema: s.optional(s.lazy(() => thingPrincipalTypeVariantDzwnerSchema)),
          },
        ],
        headers: [
          { name: "x-amzn-principal", value: request.xAmznPrincipal, schema: s.string() },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Principals.AttachThingPrincipalError,
      },
      options,
    );
  }

  /**
   * Detach Thing Principal
   *
   * @remarks
   * Detaches the specified principal from the specified thing. A principal can be X.509
   * certificates, IAM users, groups, and roles, Amazon Cognito identities or federated identities.
   * This call is asynchronous. It might take several seconds for the detachment to propagate.
   * Requires permission to access the DetachThingPrincipal action.
   *
   * @returns Success
   *
   * @throws {@link Principals.DetachThingPrincipalError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  detachThingPrincipal(
    request: Principals.DetachThingPrincipalRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Principals.DetachThingPrincipalError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/things/{thingName}/principals"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "thingName", value: request.thingName, schema: s.string() }],
        query: [],
        headers: [
          { name: "x-amzn-principal", value: request.xAmznPrincipal, schema: s.string() },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Principals.DetachThingPrincipalError,
      },
      options,
    );
  }

  /**
   * List Principal Things
   *
   * @remarks
   * Lists the things associated with the specified principal. A principal can be X.509
   * certificates, IAM users, groups, and roles, Amazon Cognito identities or federated identities.
   * Requires permission to access the ListPrincipalThings action.
   *
   * @returns Success
   *
   * @throws {@link Principals.ListPrincipalThingsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listPrincipalThings(
    request: Principals.ListPrincipalThingsRequest,
    options?: RequestOptions,
  ): ApiPromise<ListPrincipalThingsResponse, Principals.ListPrincipalThingsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/principals/things"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
        ],
        headers: [{ name: "x-amzn-principal", value: request.xAmznPrincipal, schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listPrincipalThingsResponseSchema },
        errorFactory: Principals.ListPrincipalThingsError,
      },
      options,
    );
  }

  /**
   * List Principal Things V2
   *
   * @remarks
   * Lists the things associated with the specified principal. A principal can be an X.509
   * certificate or an Amazon Cognito ID. Requires permission to access the ListPrincipalThings
   * action.
   *
   * @returns Success
   *
   * @throws {@link Principals.ListPrincipalThingsV2Error} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listPrincipalThingsV2(
    request: Principals.ListPrincipalThingsV2Request,
    options?: RequestOptions,
  ): ApiPromise<ListPrincipalThingsV2Response, Principals.ListPrincipalThingsV2Error> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/principals/things-v2"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          {
            name: "thingPrincipalType",
            value: request.thingPrincipalType,
            schema: s.optional(s.lazy(() => thingPrincipalTypeVariantDzwnerSchema)),
          },
        ],
        headers: [{ name: "x-amzn-principal", value: request.xAmznPrincipal, schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listPrincipalThingsV2ResponseSchema },
        errorFactory: Principals.ListPrincipalThingsV2Error,
      },
      options,
    );
  }

  /**
   * List Thing Principals
   *
   * @remarks
   * Lists the principals associated with the specified thing. A principal can be X.509
   * certificates, IAM users, groups, and roles, Amazon Cognito identities or federated identities.
   * Requires permission to access the ListThingPrincipals action.
   *
   * @returns Success
   *
   * @throws {@link Principals.ListThingPrincipalsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listThingPrincipals(
    request: Principals.ListThingPrincipalsRequest,
    options?: RequestOptions,
  ): ApiPromise<ListThingPrincipalsResponse, Principals.ListThingPrincipalsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/things/{thingName}/principals"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "thingName", value: request.thingName, schema: s.string() }],
        query: [
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listThingPrincipalsResponseSchema },
        errorFactory: Principals.ListThingPrincipalsError,
      },
      options,
    );
  }
}

export namespace Principals {
  export type AttachThingPrincipalRequest = {
    /** The name of the thing. */
    thingName: string;
    /**
     * The type of the relation you want to specify when you attach a principal to a thing.
     * EXCLUSIVE_THING - Attaches the specified principal to the specified thing, exclusively. The
     * thing will be the only thing that’s attached to the principal. NON_EXCLUSIVE_THING - Attaches
     * the specified principal to the specified thing. Multiple things can be attached to the
     * principal.
     */
    thingPrincipalType?: ThingPrincipalTypeVariantDzwner;
    /**
     * The principal, which can be a certificate ARN (as returned from the CreateCertificate
     * operation) or an Amazon Cognito ID.
     */
    xAmznPrincipal: string;
  };

  export class AttachThingPrincipalError extends ApiError {
    declare readonly payload:
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<AttachThingPrincipalError> = [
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

  export type DetachThingPrincipalRequest = {
    /** The name of the thing. */
    thingName: string;
    /**
     * If the principal is a certificate, this value must be ARN of the certificate. If the
     * principal is an Amazon Cognito identity, this value must be the ID of the Amazon Cognito
     * identity.
     */
    xAmznPrincipal: string;
  };

  export class DetachThingPrincipalError extends ApiError {
    declare readonly payload:
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DetachThingPrincipalError> = [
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

  export type ListPrincipalThingsRequest = {
    /**
     * To retrieve the next set of results, the nextToken value from a previous response; otherwise
     * null to receive the first set of results.
     */
    nextToken?: string;
    /** The maximum number of results to return in this operation. */
    maxResults?: number;
    /** The principal. */
    xAmznPrincipal: string;
  };

  export class ListPrincipalThingsError extends ApiError {
    declare readonly payload:
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListPrincipalThingsError> = [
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

  export type ListPrincipalThingsV2Request = {
    /**
     * To retrieve the next set of results, the nextToken value from a previous response; otherwise
     * null to receive the first set of results.
     */
    nextToken?: string;
    /** The maximum number of results to return in this operation. */
    maxResults?: number;
    /**
     * The type of the relation you want to filter in the response. If no value is provided in this
     * field, the response will list all things, including both the EXCLUSIVE_THING and
     * NON_EXCLUSIVE_THING attachment types. EXCLUSIVE_THING - Attaches the specified principal to
     * the specified thing, exclusively. The thing will be the only thing that’s attached to the
     * principal. NON_EXCLUSIVE_THING - Attaches the specified principal to the specified thing.
     * Multiple things can be attached to the principal.
     */
    thingPrincipalType?: ThingPrincipalTypeVariantDzwner;
    /** The principal. A principal can be an X.509 certificate or an Amazon Cognito ID. */
    xAmznPrincipal: string;
  };

  export class ListPrincipalThingsV2Error extends ApiError {
    declare readonly payload:
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListPrincipalThingsV2Error> = [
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

  export type ListThingPrincipalsRequest = {
    /** The name of the thing. */
    thingName: string;
    /**
     * To retrieve the next set of results, the nextToken value from a previous response; otherwise
     * null to receive the first set of results.
     */
    nextToken?: string;
    /** The maximum number of results to return in this operation. */
    maxResults?: number;
  };

  export class ListThingPrincipalsError extends ApiError {
    declare readonly payload:
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListThingPrincipalsError> = [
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
