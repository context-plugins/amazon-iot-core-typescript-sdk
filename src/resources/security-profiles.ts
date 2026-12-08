import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  createSecurityProfileResponseSchema,
  type CreateSecurityProfileResponse,
} from "../models/create-security-profile-response.js";
import {
  describeSecurityProfileResponseSchema,
  type DescribeSecurityProfileResponse,
} from "../models/describe-security-profile-response.js";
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
  listSecurityProfilesResponseSchema,
  type ListSecurityProfilesResponse,
} from "../models/list-security-profiles-response.js";
import {
  listTargetsForSecurityProfileResponseSchema,
  type ListTargetsForSecurityProfileResponse,
} from "../models/list-targets-for-security-profile-response.js";
import {
  resourceAlreadyExistsExceptionSchema,
  type ResourceAlreadyExistsException,
} from "../models/resource-already-exists-exception.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import {
  securityProfilesRequestUpdateSecurityProfileSchema,
  type SecurityProfilesRequestUpdateSecurityProfile,
} from "../models/security-profiles-request-update-security-profile.js";
import {
  securityProfilesRequestSchema,
  type SecurityProfilesRequest,
} from "../models/security-profiles-request.js";
import {
  updateSecurityProfileResponseSchema,
  type UpdateSecurityProfileResponse,
} from "../models/update-security-profile-response.js";
import {
  versionConflictExceptionSchema,
  type VersionConflictException,
} from "../models/version-conflict-exception.js";
import type { Servers } from "../servers.js";

export class SecurityProfiles {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Attach Security Profile
   *
   * @remarks
   * The IoT Device Defender detect feature will no longer be available to new customers starting
   * August 31, 2026. If you would like to use the detect feature, sign up prior to August 31, 2026.
   * To learn about alternatives to IoT Device Defender detect, see IoT Device Defender detect
   * feature availability change in the IoT Device Defender Developer Guide. There is no change to
   * IoT Device Defender audit availability. Associates a Device Defender security profile with a
   * thing group or this account. Each thing group or account can have up to five security profiles
   * associated with it. Requires permission to access the AttachSecurityProfile action.
   *
   * @returns Success
   *
   * @throws {@link SecurityProfiles.AttachSecurityProfileError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  attachSecurityProfile(
    request: SecurityProfiles.AttachSecurityProfileRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, SecurityProfiles.AttachSecurityProfileError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/security-profiles/{securityProfileName}/targets"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "securityProfileName", value: request.securityProfileName, schema: s.string() }],
        query: [
          { name: "securityProfileTargetArn", value: request.securityProfileTargetArn, schema: s.string() },
        ],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: SecurityProfiles.AttachSecurityProfileError,
      },
      options,
    );
  }

  /**
   * Create Security Profile
   *
   * @remarks
   * The IoT Device Defender detect feature will no longer be available to new customers starting
   * August 31, 2026. If you would like to use the detect feature, sign up prior to August 31, 2026.
   * To learn about alternatives to IoT Device Defender detect, see IoT Device Defender detect
   * feature availability change in the IoT Device Defender Developer Guide. There is no change to
   * IoT Device Defender audit availability. Creates a Device Defender security profile. Requires
   * permission to access the CreateSecurityProfile action.
   *
   * @returns Success
   *
   * @throws {@link SecurityProfiles.CreateSecurityProfileError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createSecurityProfile(
    request: SecurityProfiles.CreateSecurityProfileRequest,
    options?: RequestOptions,
  ): ApiPromise<CreateSecurityProfileResponse, SecurityProfiles.CreateSecurityProfileError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/security-profiles/{securityProfileName}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "securityProfileName", value: request.securityProfileName, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => securityProfilesRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createSecurityProfileResponseSchema },
        errorFactory: SecurityProfiles.CreateSecurityProfileError,
      },
      options,
    );
  }

  /**
   * Delete Security Profile
   *
   * @remarks
   * The IoT Device Defender detect feature will no longer be available to new customers starting
   * August 31, 2026. If you would like to use the detect feature, sign up prior to August 31, 2026.
   * To learn about alternatives to IoT Device Defender detect, see IoT Device Defender detect
   * feature availability change in the IoT Device Defender Developer Guide. There is no change to
   * IoT Device Defender audit availability. Deletes a Device Defender security profile. Requires
   * permission to access the DeleteSecurityProfile action.
   *
   * @returns Success
   *
   * @throws {@link SecurityProfiles.DeleteSecurityProfileError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteSecurityProfile(
    request: SecurityProfiles.DeleteSecurityProfileRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, SecurityProfiles.DeleteSecurityProfileError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/security-profiles/{securityProfileName}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "securityProfileName", value: request.securityProfileName, schema: s.string() }],
        query: [{ name: "expectedVersion", value: request.expectedVersion, schema: s.optional(s.int()) }],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: SecurityProfiles.DeleteSecurityProfileError,
      },
      options,
    );
  }

  /**
   * Describe Security Profile
   *
   * @remarks
   * The IoT Device Defender detect feature will no longer be available to new customers starting
   * August 31, 2026. If you would like to use the detect feature, sign up prior to August 31, 2026.
   * To learn about alternatives to IoT Device Defender detect, see IoT Device Defender detect
   * feature availability change in the IoT Device Defender Developer Guide. There is no change to
   * IoT Device Defender audit availability. Gets information about a Device Defender security
   * profile. Requires permission to access the DescribeSecurityProfile action.
   *
   * @returns Success
   *
   * @throws {@link SecurityProfiles.DescribeSecurityProfileError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeSecurityProfile(
    request: SecurityProfiles.DescribeSecurityProfileRequest,
    options?: RequestOptions,
  ): ApiPromise<DescribeSecurityProfileResponse, SecurityProfiles.DescribeSecurityProfileError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/security-profiles/{securityProfileName}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "securityProfileName", value: request.securityProfileName, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: describeSecurityProfileResponseSchema },
        errorFactory: SecurityProfiles.DescribeSecurityProfileError,
      },
      options,
    );
  }

  /**
   * Detach Security Profile
   *
   * @remarks
   * The IoT Device Defender detect feature will no longer be available to new customers starting
   * August 31, 2026. If you would like to use the detect feature, sign up prior to August 31, 2026.
   * To learn about alternatives to IoT Device Defender detect, see IoT Device Defender detect
   * feature availability change in the IoT Device Defender Developer Guide. There is no change to
   * IoT Device Defender audit availability. Disassociates a Device Defender security profile from a
   * thing group or from this account. Requires permission to access the DetachSecurityProfile
   * action.
   *
   * @returns Success
   *
   * @throws {@link SecurityProfiles.DetachSecurityProfileError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  detachSecurityProfile(
    request: SecurityProfiles.DetachSecurityProfileRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, SecurityProfiles.DetachSecurityProfileError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/security-profiles/{securityProfileName}/targets"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "securityProfileName", value: request.securityProfileName, schema: s.string() }],
        query: [
          { name: "securityProfileTargetArn", value: request.securityProfileTargetArn, schema: s.string() },
        ],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: SecurityProfiles.DetachSecurityProfileError,
      },
      options,
    );
  }

  /**
   * List Security Profiles
   *
   * @remarks
   * The IoT Device Defender detect feature will no longer be available to new customers starting
   * August 31, 2026. If you would like to use the detect feature, sign up prior to August 31, 2026.
   * To learn about alternatives to IoT Device Defender detect, see IoT Device Defender detect
   * feature availability change in the IoT Device Defender Developer Guide. There is no change to
   * IoT Device Defender audit availability. Lists the Device Defender security profiles you've
   * created. You can filter security profiles by dimension or custom metric. Requires permission to
   * access the ListSecurityProfiles action. dimensionName and metricName cannot be used in the same
   * request.
   *
   * @returns Success
   *
   * @throws {@link SecurityProfiles.ListSecurityProfilesError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listSecurityProfiles(
    request: SecurityProfiles.ListSecurityProfilesRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListSecurityProfilesResponse, SecurityProfiles.ListSecurityProfilesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/security-profiles"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "dimensionName", value: request.dimensionName, schema: s.optional(s.string()) },
          { name: "metricName", value: request.metricName, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listSecurityProfilesResponseSchema },
        errorFactory: SecurityProfiles.ListSecurityProfilesError,
      },
      options,
    );
  }

  /**
   * List Targets For Security Profile
   *
   * @remarks
   * The IoT Device Defender detect feature will no longer be available to new customers starting
   * August 31, 2026. If you would like to use the detect feature, sign up prior to August 31, 2026.
   * To learn about alternatives to IoT Device Defender detect, see IoT Device Defender detect
   * feature availability change in the IoT Device Defender Developer Guide. There is no change to
   * IoT Device Defender audit availability. Lists the targets (thing groups) associated with a
   * given Device Defender security profile. Requires permission to access the
   * ListTargetsForSecurityProfile action.
   *
   * @returns Success
   *
   * @throws {@link SecurityProfiles.ListTargetsForSecurityProfileError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listTargetsForSecurityProfile(
    request: SecurityProfiles.ListTargetsForSecurityProfileRequest,
    options?: RequestOptions,
  ): ApiPromise<ListTargetsForSecurityProfileResponse, SecurityProfiles.ListTargetsForSecurityProfileError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/security-profiles/{securityProfileName}/targets"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "securityProfileName", value: request.securityProfileName, schema: s.string() }],
        query: [
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listTargetsForSecurityProfileResponseSchema },
        errorFactory: SecurityProfiles.ListTargetsForSecurityProfileError,
      },
      options,
    );
  }

  /**
   * Update Security Profile
   *
   * @remarks
   * The IoT Device Defender detect feature will no longer be available to new customers starting
   * August 31, 2026. If you would like to use the detect feature, sign up prior to August 31, 2026.
   * To learn about alternatives to IoT Device Defender detect, see IoT Device Defender detect
   * feature availability change in the IoT Device Defender Developer Guide. There is no change to
   * IoT Device Defender audit availability. Updates a Device Defender security profile. Requires
   * permission to access the UpdateSecurityProfile action.
   *
   * @returns Success
   *
   * @throws {@link SecurityProfiles.UpdateSecurityProfileError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateSecurityProfile(
    request: SecurityProfiles.UpdateSecurityProfileRequest,
    options?: RequestOptions,
  ): ApiPromise<UpdateSecurityProfileResponse, SecurityProfiles.UpdateSecurityProfileError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default("/security-profiles/{securityProfileName}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "securityProfileName", value: request.securityProfileName, schema: s.string() }],
        query: [{ name: "expectedVersion", value: request.expectedVersion, schema: s.optional(s.int()) }],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => securityProfilesRequestUpdateSecurityProfileSchema)),
        },
      },
      {
        success: { kind: "json", schema: updateSecurityProfileResponseSchema },
        errorFactory: SecurityProfiles.UpdateSecurityProfileError,
      },
      options,
    );
  }
}

export namespace SecurityProfiles {
  export type AttachSecurityProfileRequest = {
    /** The security profile that is attached. */
    securityProfileName: string;
    /** The ARN of the target (thing group) to which the security profile is attached. */
    securityProfileTargetArn: string;
  };

  export class AttachSecurityProfileError extends ApiError {
    declare readonly payload:
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"limitExceededException", LimitExceededException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"versionConflictException", VersionConflictException>
      | Undeclared;

    static readonly errors: ErrorDecoders<AttachSecurityProfileError> = [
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
        on: 409,
        kind: "versionConflictException",
        decode: { kind: "json", schema: versionConflictExceptionSchema },
      },
    ];
  }

  export type CreateSecurityProfileRequest = {
    /** The name you are giving to the security profile. */
    securityProfileName: string;
    body?: SecurityProfilesRequest;
  };

  export class CreateSecurityProfileError extends ApiError {
    declare readonly payload:
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceAlreadyExistsException", ResourceAlreadyExistsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateSecurityProfileError> = [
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
        on: 409,
        kind: "resourceAlreadyExistsException",
        decode: { kind: "json", schema: resourceAlreadyExistsExceptionSchema },
      },
    ];
  }

  export type DeleteSecurityProfileRequest = {
    /** The name of the security profile to be deleted. */
    securityProfileName: string;
    /**
     * The expected version of the security profile. A new version is generated whenever the
     * security profile is updated. If you specify a value that is different from the actual
     * version, a VersionConflictException is thrown.
     */
    expectedVersion?: number;
  };

  export class DeleteSecurityProfileError extends ApiError {
    declare readonly payload:
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"versionConflictException", VersionConflictException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteSecurityProfileError> = [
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
        on: 409,
        kind: "versionConflictException",
        decode: { kind: "json", schema: versionConflictExceptionSchema },
      },
    ];
  }

  export type DescribeSecurityProfileRequest = {
    /** The name of the security profile whose information you want to get. */
    securityProfileName: string;
  };

  export class DescribeSecurityProfileError extends ApiError {
    declare readonly payload:
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeSecurityProfileError> = [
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

  export type DetachSecurityProfileRequest = {
    /** The security profile that is detached. */
    securityProfileName: string;
    /** The ARN of the thing group from which the security profile is detached. */
    securityProfileTargetArn: string;
  };

  export class DetachSecurityProfileError extends ApiError {
    declare readonly payload:
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DetachSecurityProfileError> = [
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

  export type ListSecurityProfilesRequest = {
    /** The token for the next set of results. */
    nextToken?: string;
    /** The maximum number of results to return at one time. */
    maxResults?: number;
    /**
     * A filter to limit results to the security profiles that use the defined dimension. Cannot be
     * used with metricName
     */
    dimensionName?: string;
    /** The name of the custom metric. Cannot be used with dimensionName. */
    metricName?: string;
  };

  export class ListSecurityProfilesError extends ApiError {
    declare readonly payload:
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListSecurityProfilesError> = [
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

  export type ListTargetsForSecurityProfileRequest = {
    /** The security profile. */
    securityProfileName: string;
    /** The token for the next set of results. */
    nextToken?: string;
    /** The maximum number of results to return at one time. */
    maxResults?: number;
  };

  export class ListTargetsForSecurityProfileError extends ApiError {
    declare readonly payload:
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListTargetsForSecurityProfileError> = [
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

  export type UpdateSecurityProfileRequest = {
    /** The name of the security profile you want to update. */
    securityProfileName: string;
    /**
     * The expected version of the security profile. A new version is generated whenever the
     * security profile is updated. If you specify a value that is different from the actual
     * version, a VersionConflictException is thrown.
     */
    expectedVersion?: number;
    body?: SecurityProfilesRequestUpdateSecurityProfile;
  };

  export class UpdateSecurityProfileError extends ApiError {
    declare readonly payload:
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"versionConflictException", VersionConflictException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateSecurityProfileError> = [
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
        on: 409,
        kind: "versionConflictException",
        decode: { kind: "json", schema: versionConflictExceptionSchema },
      },
    ];
  }
}
