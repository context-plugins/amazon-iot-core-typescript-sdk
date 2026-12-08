import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import { conflictExceptionSchema, type ConflictException } from "../models/conflict-exception.js";
import {
  conflictingResourceUpdateExceptionSchema,
  type ConflictingResourceUpdateException,
} from "../models/conflicting-resource-update-exception.js";
import {
  createPackageVersionResponseSchema,
  type CreatePackageVersionResponse,
} from "../models/create-package-version-response.js";
import {
  createPolicyVersionResponseSchema,
  type CreatePolicyVersionResponse,
} from "../models/create-policy-version-response.js";
import {
  createProvisioningTemplateVersionResponseSchema,
  type CreateProvisioningTemplateVersionResponse,
} from "../models/create-provisioning-template-version-response.js";
import {
  deleteConflictExceptionSchema,
  type DeleteConflictException,
} from "../models/delete-conflict-exception.js";
import {
  describeProvisioningTemplateVersionResponseSchema,
  type DescribeProvisioningTemplateVersionResponse,
} from "../models/describe-provisioning-template-version-response.js";
import {
  getPackageVersionResponseSchema,
  type GetPackageVersionResponse,
} from "../models/get-package-version-response.js";
import {
  getPolicyVersionResponseSchema,
  type GetPolicyVersionResponse,
} from "../models/get-policy-version-response.js";
import {
  internalFailureExceptionSchema,
  type InternalFailureException,
} from "../models/internal-failure-exception.js";
import {
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
import {
  invalidRequestExceptionSchema,
  type InvalidRequestException,
} from "../models/invalid-request-exception.js";
import {
  listPackageVersionsResponseSchema,
  type ListPackageVersionsResponse,
} from "../models/list-package-versions-response.js";
import {
  listPolicyVersionsResponseSchema,
  type ListPolicyVersionsResponse,
} from "../models/list-policy-versions-response.js";
import {
  listProvisioningTemplateVersionsResponseSchema,
  type ListProvisioningTemplateVersionsResponse,
} from "../models/list-provisioning-template-versions-response.js";
import {
  packagesVersionsRequestUpdatePackageVersionSchema,
  type PackagesVersionsRequestUpdatePackageVersion,
} from "../models/packages-versions-request-update-package-version.js";
import {
  packagesVersionsRequestSchema,
  type PackagesVersionsRequest,
} from "../models/packages-versions-request.js";
import {
  policiesVersionRequestSchema,
  type PoliciesVersionRequest,
} from "../models/policies-version-request.js";
import {
  provisioningTemplatesVersionsRequestSchema,
  type ProvisioningTemplatesVersionsRequest,
} from "../models/provisioning-templates-versions-request.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import {
  serviceQuotaExceededExceptionSchema,
  type ServiceQuotaExceededException,
} from "../models/service-quota-exceeded-exception.js";
import {
  serviceUnavailableExceptionSchema,
  type ServiceUnavailableException,
} from "../models/service-unavailable-exception.js";
import {
  statusListPackageVersionsSchema,
  type StatusListPackageVersions,
} from "../models/status-list-package-versions.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import { unauthorizedExceptionSchema, type UnauthorizedException } from "../models/unauthorized-exception.js";
import {
  versionsLimitExceededExceptionSchema,
  type VersionsLimitExceededException,
} from "../models/versions-limit-exceeded-exception.js";
import type { Servers } from "../servers.js";

export class Versions {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Package Version
   *
   * @remarks
   * Creates a new version for an existing IoT software package. Requires permission to access the
   * CreatePackageVersion and GetIndexingConfiguration actions.
   *
   * @returns Success
   *
   * @throws {@link Versions.CreatePackageVersionError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createPackageVersion(
    request: Versions.CreatePackageVersionRequest,
    options?: RequestOptions,
  ): ApiPromise<CreatePackageVersionResponse, Versions.CreatePackageVersionError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/packages/{packageName}/versions/{versionName}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "packageName", value: request.packageName, schema: s.string() },
          { name: "versionName", value: request.versionName, schema: s.string() },
        ],
        query: [{ name: "clientToken", value: request.clientToken, schema: s.optional(s.string()) }],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => packagesVersionsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createPackageVersionResponseSchema },
        errorFactory: Versions.CreatePackageVersionError,
      },
      options,
    );
  }

  /**
   * Create Policy Version
   *
   * @remarks
   * Creates a new version of the specified IoT policy. To update a policy, create a new policy
   * version. A managed policy can have up to five versions. If the policy has five versions, you
   * must use DeletePolicyVersion to delete an existing version before you create a new one.
   * Optionally, you can set the new version as the policy's default version. The default version is
   * the operative version (that is, the version that is in effect for the certificates to which the
   * policy is attached). Requires permission to access the CreatePolicyVersion action.
   *
   * @returns Success
   *
   * @throws {@link Versions.CreatePolicyVersion2Error} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createPolicyVersion2(
    request: Versions.CreatePolicyVersion2Request,
    options?: RequestOptions,
  ): ApiPromise<CreatePolicyVersionResponse, Versions.CreatePolicyVersion2Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/policies/{policyName}/version"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "policyName", value: request.policyName, schema: s.string() }],
        query: [{ name: "setAsDefault", value: request.setAsDefault, schema: s.optional(s.boolean()) }],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => policiesVersionRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createPolicyVersionResponseSchema },
        errorFactory: Versions.CreatePolicyVersion2Error,
      },
      options,
    );
  }

  /**
   * Create Provisioning Template Version
   *
   * @remarks
   * Creates a new version of a provisioning template. Requires permission to access the
   * CreateProvisioningTemplateVersion action.
   *
   * @returns Success
   *
   * @throws {@link Versions.CreateProvisioningTemplateVersion2Error} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createProvisioningTemplateVersion2(
    request: Versions.CreateProvisioningTemplateVersion2Request,
    options?: RequestOptions,
  ): ApiPromise<CreateProvisioningTemplateVersionResponse, Versions.CreateProvisioningTemplateVersion2Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/provisioning-templates/{templateName}/versions"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "templateName", value: request.templateName, schema: s.string() }],
        query: [{ name: "setAsDefault", value: request.setAsDefault, schema: s.optional(s.boolean()) }],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => provisioningTemplatesVersionsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createProvisioningTemplateVersionResponseSchema },
        errorFactory: Versions.CreateProvisioningTemplateVersion2Error,
      },
      options,
    );
  }

  /**
   * Delete Package Version
   *
   * @remarks
   * Deletes a specific version from a software package. Note: If a package version is designated as
   * default, you must remove the designation from the software package using the UpdatePackage
   * action.
   *
   * @returns Success
   *
   * @throws {@link Versions.DeletePackageVersionError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deletePackageVersion(
    request: Versions.DeletePackageVersionRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Versions.DeletePackageVersionError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/packages/{packageName}/versions/{versionName}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "packageName", value: request.packageName, schema: s.string() },
          { name: "versionName", value: request.versionName, schema: s.string() },
        ],
        query: [{ name: "clientToken", value: request.clientToken, schema: s.optional(s.string()) }],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Versions.DeletePackageVersionError,
      },
      options,
    );
  }

  /**
   * Delete Policy Version
   *
   * @remarks
   * Deletes the specified version of the specified policy. You cannot delete the default version of
   * a policy using this action. To delete the default version of a policy, use DeletePolicy. To
   * find out which version of a policy is marked as the default version, use ListPolicyVersions.
   * Requires permission to access the DeletePolicyVersion action.
   *
   * @returns Success
   *
   * @throws {@link Versions.DeletePolicyVersion2Error} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deletePolicyVersion2(
    request: Versions.DeletePolicyVersion2Request,
    options?: RequestOptions,
  ): ApiPromise<string, Versions.DeletePolicyVersion2Error> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/policies/{policyName}/version/{policyVersionId}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "policyName", value: request.policyName, schema: s.string() },
          { name: "policyVersionId", value: request.policyVersionId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: Versions.DeletePolicyVersion2Error,
      },
      options,
    );
  }

  /**
   * Delete Provisioning Template Version
   *
   * @remarks
   * Deletes a provisioning template version. Requires permission to access the
   * DeleteProvisioningTemplateVersion action.
   *
   * @returns Success
   *
   * @throws {@link Versions.DeleteProvisioningTemplateVersion2Error} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteProvisioningTemplateVersion2(
    request: Versions.DeleteProvisioningTemplateVersion2Request,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Versions.DeleteProvisioningTemplateVersion2Error> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/provisioning-templates/{templateName}/versions/{versionId}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "templateName", value: request.templateName, schema: s.string() },
          { name: "versionId", value: request.versionId, schema: s.int() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Versions.DeleteProvisioningTemplateVersion2Error,
      },
      options,
    );
  }

  /**
   * Describe Provisioning Template Version
   *
   * @remarks
   * Returns information about a provisioning template version. Requires permission to access the
   * DescribeProvisioningTemplateVersion action.
   *
   * @returns Success
   *
   * @throws {@link Versions.DescribeProvisioningTemplateVersion2Error} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeProvisioningTemplateVersion2(
    request: Versions.DescribeProvisioningTemplateVersion2Request,
    options?: RequestOptions,
  ): ApiPromise<
    DescribeProvisioningTemplateVersionResponse,
    Versions.DescribeProvisioningTemplateVersion2Error
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/provisioning-templates/{templateName}/versions/{versionId}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "templateName", value: request.templateName, schema: s.string() },
          { name: "versionId", value: request.versionId, schema: s.int() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: describeProvisioningTemplateVersionResponseSchema },
        errorFactory: Versions.DescribeProvisioningTemplateVersion2Error,
      },
      options,
    );
  }

  /**
   * Get Package Version
   *
   * @remarks
   * Gets information about the specified package version. Requires permission to access the
   * GetPackageVersion action.
   *
   * @returns Success
   *
   * @throws {@link Versions.GetPackageVersionError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getPackageVersion(
    request: Versions.GetPackageVersionRequest,
    options?: RequestOptions,
  ): ApiPromise<GetPackageVersionResponse, Versions.GetPackageVersionError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/packages/{packageName}/versions/{versionName}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "packageName", value: request.packageName, schema: s.string() },
          { name: "versionName", value: request.versionName, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getPackageVersionResponseSchema },
        errorFactory: Versions.GetPackageVersionError,
      },
      options,
    );
  }

  /**
   * Get Policy Version
   *
   * @remarks
   * Gets information about the specified policy version. Requires permission to access the
   * GetPolicyVersion action.
   *
   * @returns Success
   *
   * @throws {@link Versions.GetPolicyVersion2Error} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getPolicyVersion2(
    request: Versions.GetPolicyVersion2Request,
    options?: RequestOptions,
  ): ApiPromise<GetPolicyVersionResponse, Versions.GetPolicyVersion2Error> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/policies/{policyName}/version/{policyVersionId}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "policyName", value: request.policyName, schema: s.string() },
          { name: "policyVersionId", value: request.policyVersionId, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getPolicyVersionResponseSchema },
        errorFactory: Versions.GetPolicyVersion2Error,
      },
      options,
    );
  }

  /**
   * List Package Versions
   *
   * @remarks
   * Lists the software package versions associated to the account. Requires permission to access
   * the ListPackageVersions action.
   *
   * @returns Success
   *
   * @throws {@link Versions.ListPackageVersionsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listPackageVersions(
    request: Versions.ListPackageVersionsRequest,
    options?: RequestOptions,
  ): ApiPromise<ListPackageVersionsResponse, Versions.ListPackageVersionsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/packages/{packageName}/versions"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "packageName", value: request.packageName, schema: s.string() }],
        query: [
          {
            name: "status",
            value: request.status,
            schema: s.optional(s.lazy(() => statusListPackageVersionsSchema)),
          },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listPackageVersionsResponseSchema },
        errorFactory: Versions.ListPackageVersionsError,
      },
      options,
    );
  }

  /**
   * List Policy Versions
   *
   * @remarks
   * Lists the versions of the specified policy and identifies the default version. Requires
   * permission to access the ListPolicyVersions action.
   *
   * @returns Success
   *
   * @throws {@link Versions.ListPolicyVersions2Error} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listPolicyVersions2(
    request: Versions.ListPolicyVersions2Request,
    options?: RequestOptions,
  ): ApiPromise<ListPolicyVersionsResponse, Versions.ListPolicyVersions2Error> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/policies/{policyName}/version"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "policyName", value: request.policyName, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listPolicyVersionsResponseSchema },
        errorFactory: Versions.ListPolicyVersions2Error,
      },
      options,
    );
  }

  /**
   * List Provisioning Template Versions
   *
   * @remarks
   * A list of provisioning template versions. Requires permission to access the
   * ListProvisioningTemplateVersions action.
   *
   * @returns Success
   *
   * @throws {@link Versions.ListProvisioningTemplateVersions2Error} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listProvisioningTemplateVersions2(
    request: Versions.ListProvisioningTemplateVersions2Request,
    options?: RequestOptions,
  ): ApiPromise<ListProvisioningTemplateVersionsResponse, Versions.ListProvisioningTemplateVersions2Error> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/provisioning-templates/{templateName}/versions"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "templateName", value: request.templateName, schema: s.string() }],
        query: [
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listProvisioningTemplateVersionsResponseSchema },
        errorFactory: Versions.ListProvisioningTemplateVersions2Error,
      },
      options,
    );
  }

  /**
   * Set Default Policy Version
   *
   * @remarks
   * Sets the specified version of the specified policy as the policy's default (operative) version.
   * This action affects all certificates to which the policy is attached. To list the principals
   * the policy is attached to, use the ListPrincipalPolicies action. Requires permission to access
   * the SetDefaultPolicyVersion action.
   *
   * @returns Success
   *
   * @throws {@link Versions.SetDefaultPolicyVersion2Error} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  setDefaultPolicyVersion2(
    request: Versions.SetDefaultPolicyVersion2Request,
    options?: RequestOptions,
  ): ApiPromise<string, Versions.SetDefaultPolicyVersion2Error> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default("/policies/{policyName}/version/{policyVersionId}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "policyName", value: request.policyName, schema: s.string() },
          { name: "policyVersionId", value: request.policyVersionId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: Versions.SetDefaultPolicyVersion2Error,
      },
      options,
    );
  }

  /**
   * Update Package Version
   *
   * @remarks
   * Updates the supported fields for a specific package version. Requires permission to access the
   * UpdatePackageVersion and GetIndexingConfiguration actions.
   *
   * @returns Success
   *
   * @throws {@link Versions.UpdatePackageVersionError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updatePackageVersion(
    request: Versions.UpdatePackageVersionRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Versions.UpdatePackageVersionError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default("/packages/{packageName}/versions/{versionName}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "packageName", value: request.packageName, schema: s.string() },
          { name: "versionName", value: request.versionName, schema: s.string() },
        ],
        query: [{ name: "clientToken", value: request.clientToken, schema: s.optional(s.string()) }],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => packagesVersionsRequestUpdatePackageVersionSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Versions.UpdatePackageVersionError,
      },
      options,
    );
  }
}

export namespace Versions {
  export type CreatePackageVersionRequest = {
    /** The name of the associated software package. */
    packageName: string;
    /** The name of the new package version. */
    versionName: string;
    /**
     * A unique case-sensitive identifier that you can provide to ensure the idempotency of the
     * request. Don't reuse this client token if a new idempotent request is required.
     */
    clientToken?: string;
    body?: PackagesVersionsRequest;
  };

  export class CreatePackageVersionError extends ApiError {
    declare readonly payload:
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreatePackageVersionError> = [
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 402,
        kind: "serviceQuotaExceededException",
        decode: { kind: "json", schema: serviceQuotaExceededExceptionSchema },
      },
      { on: 400, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type CreatePolicyVersion2Request = {
    /** The policy name. */
    policyName: string;
    /**
     * Specifies whether the policy version is set as the default. When this parameter is true, the
     * new policy version becomes the operative version (that is, the version that is in effect for
     * the certificates to which the policy is attached).
     */
    setAsDefault?: boolean;
    body?: PoliciesVersionRequest;
  };

  export class CreatePolicyVersion2Error extends ApiError {
    declare readonly payload:
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Declared<"versionsLimitExceededException", VersionsLimitExceededException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreatePolicyVersion2Error> = [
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
      {
        on: 409,
        kind: "versionsLimitExceededException",
        decode: { kind: "json", schema: versionsLimitExceededExceptionSchema },
      },
    ];
  }

  export type CreateProvisioningTemplateVersion2Request = {
    /** The name of the provisioning template. */
    templateName: string;
    /** Sets a fleet provision template version as the default version. */
    setAsDefault?: boolean;
    body?: ProvisioningTemplatesVersionsRequest;
  };

  export class CreateProvisioningTemplateVersion2Error extends ApiError {
    declare readonly payload:
      | Declared<"conflictingResourceUpdateException", ConflictingResourceUpdateException>
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateProvisioningTemplateVersion2Error> = [
      {
        on: 409,
        kind: "conflictingResourceUpdateException",
        decode: { kind: "json", schema: conflictingResourceUpdateExceptionSchema },
      },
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
        on: 401,
        kind: "unauthorizedException",
        decode: { kind: "json", schema: unauthorizedExceptionSchema },
      },
    ];
  }

  export type DeletePackageVersionRequest = {
    /** The name of the associated software package. */
    packageName: string;
    /** The name of the target package version. */
    versionName: string;
    /**
     * A unique case-sensitive identifier that you can provide to ensure the idempotency of the
     * request. Don't reuse this client token if a new idempotent request is required.
     */
    clientToken?: string;
  };

  export class DeletePackageVersionError extends ApiError {
    declare readonly payload:
      | Declared<"internalServerException", InternalServerException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeletePackageVersionError> = [
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      { on: 400, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type DeletePolicyVersion2Request = {
    /** The name of the policy. */
    policyName: string;
    /** The policy version ID. */
    policyVersionId: string;
  };

  export class DeletePolicyVersion2Error extends ApiError {
    declare readonly payload:
      | Declared<"deleteConflictException", DeleteConflictException>
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeletePolicyVersion2Error> = [
      {
        on: 409,
        kind: "deleteConflictException",
        decode: { kind: "json", schema: deleteConflictExceptionSchema },
      },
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

  export type DeleteProvisioningTemplateVersion2Request = {
    /** The name of the provisioning template version to delete. */
    templateName: string;
    /** The provisioning template version ID to delete. */
    versionId: number;
  };

  export class DeleteProvisioningTemplateVersion2Error extends ApiError {
    declare readonly payload:
      | Declared<"conflictingResourceUpdateException", ConflictingResourceUpdateException>
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteProvisioningTemplateVersion2Error> = [
      {
        on: 409,
        kind: "conflictingResourceUpdateException",
        decode: { kind: "json", schema: conflictingResourceUpdateExceptionSchema },
      },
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
        on: 401,
        kind: "unauthorizedException",
        decode: { kind: "json", schema: unauthorizedExceptionSchema },
      },
    ];
  }

  export type DescribeProvisioningTemplateVersion2Request = {
    /** The template name. */
    templateName: string;
    /** The provisioning template version ID. */
    versionId: number;
  };

  export class DescribeProvisioningTemplateVersion2Error extends ApiError {
    declare readonly payload:
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeProvisioningTemplateVersion2Error> = [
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
        on: 401,
        kind: "unauthorizedException",
        decode: { kind: "json", schema: unauthorizedExceptionSchema },
      },
    ];
  }

  export type GetPackageVersionRequest = {
    /** The name of the associated package. */
    packageName: string;
    /** The name of the target package version. */
    versionName: string;
  };

  export class GetPackageVersionError extends ApiError {
    declare readonly payload:
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetPackageVersionError> = [
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 400, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type GetPolicyVersion2Request = {
    /** The name of the policy. */
    policyName: string;
    /** The policy version ID. */
    policyVersionId: string;
  };

  export class GetPolicyVersion2Error extends ApiError {
    declare readonly payload:
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetPolicyVersion2Error> = [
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

  export type ListPackageVersionsRequest = {
    /** The name of the target software package. */
    packageName: string;
    /** The status of the package version. For more information, see Package version lifecycle. */
    status?: StatusListPackageVersions;
    /** The maximum number of results to return at one time. */
    maxResults?: number;
    /** The token for the next set of results. */
    nextToken?: string;
  };

  export class ListPackageVersionsError extends ApiError {
    declare readonly payload:
      | Declared<"internalServerException", InternalServerException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListPackageVersionsError> = [
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      { on: 400, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type ListPolicyVersions2Request = {
    /** The policy name. */
    policyName: string;
  };

  export class ListPolicyVersions2Error extends ApiError {
    declare readonly payload:
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListPolicyVersions2Error> = [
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

  export type ListProvisioningTemplateVersions2Request = {
    /** The name of the provisioning template. */
    templateName: string;
    /** The maximum number of results to return at one time. */
    maxResults?: number;
    /** A token to retrieve the next set of results. */
    nextToken?: string;
  };

  export class ListProvisioningTemplateVersions2Error extends ApiError {
    declare readonly payload:
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListProvisioningTemplateVersions2Error> = [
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
        on: 401,
        kind: "unauthorizedException",
        decode: { kind: "json", schema: unauthorizedExceptionSchema },
      },
    ];
  }

  export type SetDefaultPolicyVersion2Request = {
    /** The policy name. */
    policyName: string;
    /** The policy version ID. */
    policyVersionId: string;
  };

  export class SetDefaultPolicyVersion2Error extends ApiError {
    declare readonly payload:
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<SetDefaultPolicyVersion2Error> = [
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

  export type UpdatePackageVersionRequest = {
    /** The name of the associated software package. */
    packageName: string;
    /** The name of the target package version. */
    versionName: string;
    /**
     * A unique case-sensitive identifier that you can provide to ensure the idempotency of the
     * request. Don't reuse this client token if a new idempotent request is required.
     */
    clientToken?: string;
    body?: PackagesVersionsRequestUpdatePackageVersion;
  };

  export class UpdatePackageVersionError extends ApiError {
    declare readonly payload:
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdatePackageVersionError> = [
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 400, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }
}
