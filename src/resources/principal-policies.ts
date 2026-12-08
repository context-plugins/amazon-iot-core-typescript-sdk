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
  listPrincipalPoliciesResponseSchema,
  type ListPrincipalPoliciesResponse,
} from "../models/list-principal-policies-response.js";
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

export class PrincipalPolicies {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Attach Principal Policy
   *
   * @remarks
   * Attaches the specified policy to the specified principal (certificate or other credential).
   * Note: This action is deprecated and works as expected for backward compatibility, but we won't
   * add enhancements. Use AttachPolicy instead. Requires permission to access the
   * AttachPrincipalPolicy action.
   *
   * @returns Success
   *
   * @throws {@link PrincipalPolicies.AttachPrincipalPolicyError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   *
   * @deprecated
   */
  attachPrincipalPolicy(
    request: PrincipalPolicies.AttachPrincipalPolicyRequest,
    options?: RequestOptions,
  ): ApiPromise<string, PrincipalPolicies.AttachPrincipalPolicyError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/principal-policies/{policyName}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "policyName", value: request.policyName, schema: s.string() }],
        query: [],
        headers: [
          { name: "x-amzn-iot-principal", value: request.xAmznIotPrincipal, schema: s.string() },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: PrincipalPolicies.AttachPrincipalPolicyError,
      },
      options,
    );
  }

  /**
   * Detach Principal Policy
   *
   * @remarks
   * Removes the specified policy from the specified certificate. Note: This action is deprecated
   * and works as expected for backward compatibility, but we won't add enhancements. Use
   * DetachPolicy instead. Requires permission to access the DetachPrincipalPolicy action.
   *
   * @returns Success
   *
   * @throws {@link PrincipalPolicies.DetachPrincipalPolicyError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   *
   * @deprecated
   */
  detachPrincipalPolicy(
    request: PrincipalPolicies.DetachPrincipalPolicyRequest,
    options?: RequestOptions,
  ): ApiPromise<string, PrincipalPolicies.DetachPrincipalPolicyError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/principal-policies/{policyName}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "policyName", value: request.policyName, schema: s.string() }],
        query: [],
        headers: [
          { name: "x-amzn-iot-principal", value: request.xAmznIotPrincipal, schema: s.string() },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: PrincipalPolicies.DetachPrincipalPolicyError,
      },
      options,
    );
  }

  /**
   * List Principal Policies
   *
   * @remarks
   * Lists the policies attached to the specified principal. If you use an Cognito identity, the ID
   * must be in AmazonCognito Identity format. Note: This action is deprecated and works as expected
   * for backward compatibility, but we won't add enhancements. Use ListAttachedPolicies instead.
   * Requires permission to access the ListPrincipalPolicies action.
   *
   * @returns Success
   *
   * @throws {@link PrincipalPolicies.ListPrincipalPoliciesError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   *
   * @deprecated
   */
  listPrincipalPolicies(
    request: PrincipalPolicies.ListPrincipalPoliciesRequest,
    options?: RequestOptions,
  ): ApiPromise<ListPrincipalPoliciesResponse, PrincipalPolicies.ListPrincipalPoliciesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/principal-policies"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "marker", value: request.marker, schema: s.optional(s.string()) },
          { name: "pageSize", value: request.pageSize, schema: s.optional(s.int()) },
          { name: "isAscendingOrder", value: request.isAscendingOrder, schema: s.optional(s.boolean()) },
        ],
        headers: [{ name: "x-amzn-iot-principal", value: request.xAmznIotPrincipal, schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listPrincipalPoliciesResponseSchema },
        errorFactory: PrincipalPolicies.ListPrincipalPoliciesError,
      },
      options,
    );
  }
}

export namespace PrincipalPolicies {
  export type AttachPrincipalPolicyRequest = {
    /** The policy name. */
    policyName: string;
    /**
     * The principal, which can be a certificate ARN (as returned from the CreateCertificate
     * operation) or an Amazon Cognito ID.
     */
    xAmznIotPrincipal: string;
  };

  export class AttachPrincipalPolicyError extends ApiError {
    declare readonly payload:
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"limitExceededException", LimitExceededException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<AttachPrincipalPolicyError> = [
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

  export type DetachPrincipalPolicyRequest = {
    /** The name of the policy to detach. */
    policyName: string;
    /**
     * The principal. Valid principals are CertificateArn
     * (arn:aws:iot:region:accountId:cert/certificateId), thingGroupArn
     * (arn:aws:iot:region:accountId:thinggroup/groupName) and CognitoId (region:id).
     */
    xAmznIotPrincipal: string;
  };

  export class DetachPrincipalPolicyError extends ApiError {
    declare readonly payload:
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DetachPrincipalPolicyError> = [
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

  export type ListPrincipalPoliciesRequest = {
    /** The marker for the next set of results. */
    marker?: string;
    /** The result page size. */
    pageSize?: number;
    /**
     * Specifies the order for results. If true, results are returned in ascending creation order.
     */
    isAscendingOrder?: boolean;
    /**
     * The principal. Valid principals are CertificateArn
     * (arn:aws:iot:region:accountId:cert/certificateId), thingGroupArn
     * (arn:aws:iot:region:accountId:thinggroup/groupName) and CognitoId (region:id).
     */
    xAmznIotPrincipal: string;
  };

  export class ListPrincipalPoliciesError extends ApiError {
    declare readonly payload:
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListPrincipalPoliciesError> = [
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
