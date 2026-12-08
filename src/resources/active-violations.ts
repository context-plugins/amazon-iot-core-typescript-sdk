import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import * as s from "../core/validation/index.js";
import { behaviorCriteriaTypeSchema, type BehaviorCriteriaType } from "../models/behavior-criteria-type.js";
import {
  internalFailureExceptionSchema,
  type InternalFailureException,
} from "../models/internal-failure-exception.js";
import {
  invalidRequestExceptionSchema,
  type InvalidRequestException,
} from "../models/invalid-request-exception.js";
import {
  listActiveViolationsResponseSchema,
  type ListActiveViolationsResponse,
} from "../models/list-active-violations-response.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import {
  verificationStateListActiveViolationsSchema,
  type VerificationStateListActiveViolations,
} from "../models/verification-state-list-active-violations.js";
import type { Servers } from "../servers.js";

export class ActiveViolations {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * List Active Violations
   *
   * @remarks
   * The IoT Device Defender detect feature will no longer be available to new customers starting
   * August 31, 2026. If you would like to use the detect feature, sign up prior to August 31, 2026.
   * To learn about alternatives to IoT Device Defender detect, see IoT Device Defender detect
   * feature availability change in the IoT Device Defender Developer Guide. There is no change to
   * IoT Device Defender audit availability. Lists the active violations for a given Device Defender
   * security profile. Requires permission to access the ListActiveViolations action.
   *
   * @returns Success
   *
   * @throws {@link ActiveViolations.ListActiveViolationsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listActiveViolations(
    request: ActiveViolations.ListActiveViolationsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListActiveViolationsResponse, ActiveViolations.ListActiveViolationsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/active-violations"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "thingName", value: request.thingName, schema: s.optional(s.string()) },
          { name: "securityProfileName", value: request.securityProfileName, schema: s.optional(s.string()) },
          {
            name: "behaviorCriteriaType",
            value: request.behaviorCriteriaType,
            schema: s.optional(s.lazy(() => behaviorCriteriaTypeSchema)),
          },
          {
            name: "listSuppressedAlerts",
            value: request.listSuppressedAlerts,
            schema: s.optional(s.boolean()),
          },
          {
            name: "verificationState",
            value: request.verificationState,
            schema: s.optional(s.lazy(() => verificationStateListActiveViolationsSchema)),
          },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listActiveViolationsResponseSchema },
        errorFactory: ActiveViolations.ListActiveViolationsError,
      },
      options,
    );
  }
}

export namespace ActiveViolations {
  export type ListActiveViolationsRequest = {
    /** The name of the thing whose active violations are listed. */
    thingName?: string;
    /** The name of the Device Defender security profile for which violations are listed. */
    securityProfileName?: string;
    /** The criteria for a behavior. */
    behaviorCriteriaType?: BehaviorCriteriaType;
    /** A list of all suppressed alerts. */
    listSuppressedAlerts?: boolean;
    /** The verification state of the violation (detect alarm). */
    verificationState?: VerificationStateListActiveViolations;
    /** The token for the next set of results. */
    nextToken?: string;
    /** The maximum number of results to return at one time. */
    maxResults?: number;
  };

  export class ListActiveViolationsError extends ApiError {
    declare readonly payload:
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListActiveViolationsError> = [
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
