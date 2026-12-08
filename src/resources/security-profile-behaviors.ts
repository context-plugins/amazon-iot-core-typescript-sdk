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
  securityProfileBehaviorsValidateRequestSchema,
  type SecurityProfileBehaviorsValidateRequest,
} from "../models/security-profile-behaviors-validate-request.js";
import {
  validateSecurityProfileBehaviorsResponseSchema,
  type ValidateSecurityProfileBehaviorsResponse,
} from "../models/validate-security-profile-behaviors-response.js";
import type { Servers } from "../servers.js";

export class SecurityProfileBehaviors {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Validate Security Profile Behaviors
   *
   * @remarks
   * The IoT Device Defender detect feature will no longer be available to new customers starting
   * August 31, 2026. If you would like to use the detect feature, sign up prior to August 31, 2026.
   * To learn about alternatives to IoT Device Defender detect, see IoT Device Defender detect
   * feature availability change in the IoT Device Defender Developer Guide. There is no change to
   * IoT Device Defender audit availability. Validates a Device Defender security profile behaviors
   * specification. Requires permission to access the ValidateSecurityProfileBehaviors action.
   *
   * @returns Success
   *
   * @throws {@link SecurityProfileBehaviors.ValidateSecurityProfileBehaviorsError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  validateSecurityProfileBehaviors(
    request: SecurityProfileBehaviors.ValidateSecurityProfileBehaviorsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<
    ValidateSecurityProfileBehaviorsResponse,
    SecurityProfileBehaviors.ValidateSecurityProfileBehaviorsError
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/security-profile-behaviors/validate"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => securityProfileBehaviorsValidateRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: validateSecurityProfileBehaviorsResponseSchema },
        errorFactory: SecurityProfileBehaviors.ValidateSecurityProfileBehaviorsError,
      },
      options,
    );
  }
}

export namespace SecurityProfileBehaviors {
  export type ValidateSecurityProfileBehaviorsRequest = {
    body?: SecurityProfileBehaviorsValidateRequest;
  };

  export class ValidateSecurityProfileBehaviorsError extends ApiError {
    declare readonly payload:
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ValidateSecurityProfileBehaviorsError> = [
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
