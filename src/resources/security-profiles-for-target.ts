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
  listSecurityProfilesForTargetResponseSchema,
  type ListSecurityProfilesForTargetResponse,
} from "../models/list-security-profiles-for-target-response.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import type { Servers } from "../servers.js";

export class SecurityProfilesForTarget {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * List Security Profiles For Target
   *
   * @remarks
   * The IoT Device Defender detect feature will no longer be available to new customers starting
   * August 31, 2026. If you would like to use the detect feature, sign up prior to August 31, 2026.
   * To learn about alternatives to IoT Device Defender detect, see IoT Device Defender detect
   * feature availability change in the IoT Device Defender Developer Guide. There is no change to
   * IoT Device Defender audit availability. Lists the Device Defender security profiles attached to
   * a target (thing group). Requires permission to access the ListSecurityProfilesForTarget action.
   *
   * @returns Success
   *
   * @throws {@link SecurityProfilesForTarget.ListSecurityProfilesForTargetError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listSecurityProfilesForTarget(
    request: SecurityProfilesForTarget.ListSecurityProfilesForTargetRequest,
    options?: RequestOptions,
  ): ApiPromise<
    ListSecurityProfilesForTargetResponse,
    SecurityProfilesForTarget.ListSecurityProfilesForTargetError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/security-profiles-for-target"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "securityProfileTargetArn", value: request.securityProfileTargetArn, schema: s.string() },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "recursive", value: request.recursive, schema: s.optional(s.boolean()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listSecurityProfilesForTargetResponseSchema },
        errorFactory: SecurityProfilesForTarget.ListSecurityProfilesForTargetError,
      },
      options,
    );
  }
}

export namespace SecurityProfilesForTarget {
  export type ListSecurityProfilesForTargetRequest = {
    /** The ARN of the target (thing group) whose attached security profiles you want to get. */
    securityProfileTargetArn: string;
    /** The token for the next set of results. */
    nextToken?: string;
    /** The maximum number of results to return at one time. */
    maxResults?: number;
    /** If true, return child groups too. */
    recursive?: boolean;
  };

  export class ListSecurityProfilesForTargetError extends ApiError {
    declare readonly payload:
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListSecurityProfilesForTargetError> = [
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
    ];
  }
}
