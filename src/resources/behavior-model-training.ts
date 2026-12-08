import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import * as s from "../core/validation/index.js";
import {
  getBehaviorModelTrainingSummariesResponseSchema,
  type GetBehaviorModelTrainingSummariesResponse,
} from "../models/get-behavior-model-training-summaries-response.js";
import {
  internalFailureExceptionSchema,
  type InternalFailureException,
} from "../models/internal-failure-exception.js";
import {
  invalidRequestExceptionSchema,
  type InvalidRequestException,
} from "../models/invalid-request-exception.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import type { Servers } from "../servers.js";

export class BehaviorModelTraining {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Get Behavior Model Training Summaries
   *
   * @remarks
   * The IoT Device Defender detect feature will no longer be available to new customers starting
   * August 31, 2026. If you would like to use the detect feature, sign up prior to August 31, 2026.
   * To learn about alternatives to IoT Device Defender detect, see IoT Device Defender detect
   * feature availability change in the IoT Device Defender Developer Guide. There is no change to
   * IoT Device Defender audit availability. Returns a Device Defender's ML Detect Security Profile
   * training model's status. Requires permission to access the GetBehaviorModelTrainingSummaries
   * action.
   *
   * @returns Success
   *
   * @throws {@link BehaviorModelTraining.GetBehaviorModelTrainingSummariesError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getBehaviorModelTrainingSummaries(
    request: BehaviorModelTraining.GetBehaviorModelTrainingSummariesRequest = {},
    options?: RequestOptions,
  ): ApiPromise<
    GetBehaviorModelTrainingSummariesResponse,
    BehaviorModelTraining.GetBehaviorModelTrainingSummariesError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/behavior-model-training/summaries"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "securityProfileName", value: request.securityProfileName, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getBehaviorModelTrainingSummariesResponseSchema },
        errorFactory: BehaviorModelTraining.GetBehaviorModelTrainingSummariesError,
      },
      options,
    );
  }
}

export namespace BehaviorModelTraining {
  export type GetBehaviorModelTrainingSummariesRequest = {
    /** The name of the security profile. */
    securityProfileName?: string;
    /** The maximum number of results to return at one time. The default is 10. */
    maxResults?: number;
    /** The token for the next set of results. */
    nextToken?: string;
  };

  export class GetBehaviorModelTrainingSummariesError extends ApiError {
    declare readonly payload:
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetBehaviorModelTrainingSummariesError> = [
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
