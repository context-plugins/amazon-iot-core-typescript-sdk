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
  createPackageResponseSchema,
  type CreatePackageResponse,
} from "../models/create-package-response.js";
import { getPackageResponseSchema, type GetPackageResponse } from "../models/get-package-response.js";
import {
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
import { listPackagesResponseSchema, type ListPackagesResponse } from "../models/list-packages-response.js";
import {
  packagesRequestUpdatePackageSchema,
  type PackagesRequestUpdatePackage,
} from "../models/packages-request-update-package.js";
import { packagesRequestSchema, type PackagesRequest } from "../models/packages-request.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import {
  serviceQuotaExceededExceptionSchema,
  type ServiceQuotaExceededException,
} from "../models/service-quota-exceeded-exception.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import type { Servers } from "../servers.js";

export class Packages {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Package
   *
   * @remarks
   * Creates an IoT software package that can be deployed to your fleet. Requires permission to
   * access the CreatePackage and GetIndexingConfiguration actions.
   *
   * @returns Success
   *
   * @throws {@link Packages.CreatePackageError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createPackage(
    request: Packages.CreatePackageRequest,
    options?: RequestOptions,
  ): ApiPromise<CreatePackageResponse, Packages.CreatePackageError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/packages/{packageName}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "packageName", value: request.packageName, schema: s.string() }],
        query: [{ name: "clientToken", value: request.clientToken, schema: s.optional(s.string()) }],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: s.optional(s.lazy(() => packagesRequestSchema)) },
      },
      {
        success: { kind: "json", schema: createPackageResponseSchema },
        errorFactory: Packages.CreatePackageError,
      },
      options,
    );
  }

  /**
   * Delete Package
   *
   * @remarks
   * Deletes a specific version from a software package. Note: All package versions must be deleted
   * before deleting the software package. Requires permission to access the DeletePackageVersion
   * action.
   *
   * @returns Success
   *
   * @throws {@link Packages.DeletePackageError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deletePackage(
    request: Packages.DeletePackageRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Packages.DeletePackageError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/packages/{packageName}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "packageName", value: request.packageName, schema: s.string() }],
        query: [{ name: "clientToken", value: request.clientToken, schema: s.optional(s.string()) }],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Packages.DeletePackageError,
      },
      options,
    );
  }

  /**
   * Get Package
   *
   * @remarks
   * Gets information about the specified software package. Requires permission to access the
   * GetPackage action.
   *
   * @returns Success
   *
   * @throws {@link Packages.GetPackageError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getPackage(
    request: Packages.GetPackageRequest,
    options?: RequestOptions,
  ): ApiPromise<GetPackageResponse, Packages.GetPackageError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/packages/{packageName}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "packageName", value: request.packageName, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getPackageResponseSchema },
        errorFactory: Packages.GetPackageError,
      },
      options,
    );
  }

  /**
   * List Packages
   *
   * @remarks
   * Lists the software packages associated to the account. Requires permission to access the
   * ListPackages action.
   *
   * @returns Success
   *
   * @throws {@link Packages.ListPackagesError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listPackages(
    request: Packages.ListPackagesRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListPackagesResponse, Packages.ListPackagesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/packages"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listPackagesResponseSchema },
        errorFactory: Packages.ListPackagesError,
      },
      options,
    );
  }

  /**
   * Update Package
   *
   * @remarks
   * Updates the supported fields for a specific software package. Requires permission to access the
   * UpdatePackage and GetIndexingConfiguration actions.
   *
   * @returns Success
   *
   * @throws {@link Packages.UpdatePackageError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updatePackage(
    request: Packages.UpdatePackageRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Packages.UpdatePackageError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default("/packages/{packageName}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "packageName", value: request.packageName, schema: s.string() }],
        query: [{ name: "clientToken", value: request.clientToken, schema: s.optional(s.string()) }],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => packagesRequestUpdatePackageSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Packages.UpdatePackageError,
      },
      options,
    );
  }
}

export namespace Packages {
  export type CreatePackageRequest = {
    /** The name of the new software package. */
    packageName: string;
    /**
     * A unique case-sensitive identifier that you can provide to ensure the idempotency of the
     * request. Don't reuse this client token if a new idempotent request is required.
     */
    clientToken?: string;
    body?: PackagesRequest;
  };

  export class CreatePackageError extends ApiError {
    declare readonly payload:
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreatePackageError> = [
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

  export type DeletePackageRequest = {
    /** The name of the target software package. */
    packageName: string;
    /**
     * A unique case-sensitive identifier that you can provide to ensure the idempotency of the
     * request. Don't reuse this client token if a new idempotent request is required.
     */
    clientToken?: string;
  };

  export class DeletePackageError extends ApiError {
    declare readonly payload:
      | Declared<"internalServerException", InternalServerException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeletePackageError> = [
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      { on: 400, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type GetPackageRequest = {
    /** The name of the target software package. */
    packageName: string;
  };

  export class GetPackageError extends ApiError {
    declare readonly payload:
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetPackageError> = [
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

  export type ListPackagesRequest = {
    /** The maximum number of results returned at one time. */
    maxResults?: number;
    /** The token for the next set of results. */
    nextToken?: string;
  };

  export class ListPackagesError extends ApiError {
    declare readonly payload:
      | Declared<"internalServerException", InternalServerException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListPackagesError> = [
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      { on: 400, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type UpdatePackageRequest = {
    /** The name of the target software package. */
    packageName: string;
    /**
     * A unique case-sensitive identifier that you can provide to ensure the idempotency of the
     * request. Don't reuse this client token if a new idempotent request is required.
     */
    clientToken?: string;
    body?: PackagesRequestUpdatePackage;
  };

  export class UpdatePackageError extends ApiError {
    declare readonly payload:
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdatePackageError> = [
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
