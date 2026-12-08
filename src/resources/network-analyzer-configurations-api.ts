import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  accessDeniedExceptionSchema,
  type AccessDeniedException,
} from "../models/access-denied-exception.js";
import {
  apiIotwirelessConflictExceptionSchema,
  type ApiIotwirelessConflictException,
} from "../models/api-iotwireless-conflict-exception.js";
import {
  apiIotwirelessInternalServerExceptionSchema,
  type ApiIotwirelessInternalServerException,
} from "../models/api-iotwireless-internal-server-exception.js";
import {
  apiIotwirelessResourceNotFoundExceptionSchema,
  type ApiIotwirelessResourceNotFoundException,
} from "../models/api-iotwireless-resource-not-found-exception.js";
import {
  apiIotwirelessThrottlingExceptionSchema,
  type ApiIotwirelessThrottlingException,
} from "../models/api-iotwireless-throttling-exception.js";
import {
  apiIotwirelessValidationExceptionSchema,
  type ApiIotwirelessValidationException,
} from "../models/api-iotwireless-validation-exception.js";
import {
  createNetworkAnalyzerConfigurationResponseSchema,
  type CreateNetworkAnalyzerConfigurationResponse,
} from "../models/create-network-analyzer-configuration-response.js";
import {
  getNetworkAnalyzerConfigurationResponseSchema,
  type GetNetworkAnalyzerConfigurationResponse,
} from "../models/get-network-analyzer-configuration-response.js";
import {
  listNetworkAnalyzerConfigurationsResponseSchema,
  type ListNetworkAnalyzerConfigurationsResponse,
} from "../models/list-network-analyzer-configurations-response.js";
import {
  networkAnalyzerConfigurationsRequestUpdateNetworkAnalyzerConfigurationSchema,
  type NetworkAnalyzerConfigurationsRequestUpdateNetworkAnalyzerConfiguration,
} from "../models/network-analyzer-configurations-request-update-network-analyzer-configuration.js";
import {
  networkAnalyzerConfigurationsRequestSchema,
  type NetworkAnalyzerConfigurationsRequest,
} from "../models/network-analyzer-configurations-request.js";
import type { Servers } from "../servers.js";

export class NetworkAnalyzerConfigurationsApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Network Analyzer Configuration
   *
   * @remarks
   * Creates a new network analyzer configuration.
   *
   * @returns Success
   *
   * @throws {@link NetworkAnalyzerConfigurationsApi.CreateNetworkAnalyzerConfigurationError} when
   * the API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createNetworkAnalyzerConfiguration(
    request: NetworkAnalyzerConfigurationsApi.CreateNetworkAnalyzerConfigurationRequest = {},
    options?: RequestOptions,
  ): ApiPromise<
    CreateNetworkAnalyzerConfigurationResponse,
    NetworkAnalyzerConfigurationsApi.CreateNetworkAnalyzerConfigurationError
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/network-analyzer-configurations"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => networkAnalyzerConfigurationsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createNetworkAnalyzerConfigurationResponseSchema },
        errorFactory: NetworkAnalyzerConfigurationsApi.CreateNetworkAnalyzerConfigurationError,
      },
      options,
    );
  }

  /**
   * Delete Network Analyzer Configuration
   *
   * @remarks
   * Deletes a network analyzer configuration.
   *
   * @returns Success
   *
   * @throws {@link NetworkAnalyzerConfigurationsApi.DeleteNetworkAnalyzerConfigurationError} when
   * the API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteNetworkAnalyzerConfiguration(
    request: NetworkAnalyzerConfigurationsApi.DeleteNetworkAnalyzerConfigurationRequest,
    options?: RequestOptions,
  ): ApiPromise<
    Record<string, unknown>,
    NetworkAnalyzerConfigurationsApi.DeleteNetworkAnalyzerConfigurationError
  > {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.secondary("/network-analyzer-configurations/{ConfigurationName}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "ConfigurationName", value: request.configurationName, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: NetworkAnalyzerConfigurationsApi.DeleteNetworkAnalyzerConfigurationError,
      },
      options,
    );
  }

  /**
   * Get Network Analyzer Configuration
   *
   * @remarks
   * Get network analyzer configuration.
   *
   * @returns Success
   *
   * @throws {@link NetworkAnalyzerConfigurationsApi.GetNetworkAnalyzerConfigurationError} when the
   * API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getNetworkAnalyzerConfiguration(
    request: NetworkAnalyzerConfigurationsApi.GetNetworkAnalyzerConfigurationRequest,
    options?: RequestOptions,
  ): ApiPromise<
    GetNetworkAnalyzerConfigurationResponse,
    NetworkAnalyzerConfigurationsApi.GetNetworkAnalyzerConfigurationError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.secondary("/network-analyzer-configurations/{ConfigurationName}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "ConfigurationName", value: request.configurationName, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getNetworkAnalyzerConfigurationResponseSchema },
        errorFactory: NetworkAnalyzerConfigurationsApi.GetNetworkAnalyzerConfigurationError,
      },
      options,
    );
  }

  /**
   * List Network Analyzer Configurations
   *
   * @remarks
   * Lists the network analyzer configurations.
   *
   * @returns Success
   *
   * @throws {@link NetworkAnalyzerConfigurationsApi.ListNetworkAnalyzerConfigurationsError} when
   * the API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listNetworkAnalyzerConfigurations(
    request: NetworkAnalyzerConfigurationsApi.ListNetworkAnalyzerConfigurationsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<
    ListNetworkAnalyzerConfigurationsResponse,
    NetworkAnalyzerConfigurationsApi.ListNetworkAnalyzerConfigurationsError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.secondary("/network-analyzer-configurations"),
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
        success: { kind: "json", schema: listNetworkAnalyzerConfigurationsResponseSchema },
        errorFactory: NetworkAnalyzerConfigurationsApi.ListNetworkAnalyzerConfigurationsError,
      },
      options,
    );
  }

  /**
   * Update Network Analyzer Configuration
   *
   * @remarks
   * Update network analyzer configuration.
   *
   * @returns Success
   *
   * @throws {@link NetworkAnalyzerConfigurationsApi.UpdateNetworkAnalyzerConfigurationError} when
   * the API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateNetworkAnalyzerConfiguration(
    request: NetworkAnalyzerConfigurationsApi.UpdateNetworkAnalyzerConfigurationRequest,
    options?: RequestOptions,
  ): ApiPromise<
    Record<string, unknown>,
    NetworkAnalyzerConfigurationsApi.UpdateNetworkAnalyzerConfigurationError
  > {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.secondary("/network-analyzer-configurations/{ConfigurationName}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "ConfigurationName", value: request.configurationName, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(
            s.lazy(() => networkAnalyzerConfigurationsRequestUpdateNetworkAnalyzerConfigurationSchema),
          ),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: NetworkAnalyzerConfigurationsApi.UpdateNetworkAnalyzerConfigurationError,
      },
      options,
    );
  }
}

export namespace NetworkAnalyzerConfigurationsApi {
  export type CreateNetworkAnalyzerConfigurationRequest = {
    body?: NetworkAnalyzerConfigurationsRequest;
  };

  export class CreateNetworkAnalyzerConfigurationError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"apiIotwirelessConflictException", ApiIotwirelessConflictException>
      | Declared<"apiIotwirelessInternalServerException", ApiIotwirelessInternalServerException>
      | Declared<"apiIotwirelessResourceNotFoundException", ApiIotwirelessResourceNotFoundException>
      | Declared<"apiIotwirelessThrottlingException", ApiIotwirelessThrottlingException>
      | Declared<"apiIotwirelessValidationException", ApiIotwirelessValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateNetworkAnalyzerConfigurationError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 409,
        kind: "apiIotwirelessConflictException",
        decode: { kind: "json", schema: apiIotwirelessConflictExceptionSchema },
      },
      {
        on: 500,
        kind: "apiIotwirelessInternalServerException",
        decode: { kind: "json", schema: apiIotwirelessInternalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "apiIotwirelessResourceNotFoundException",
        decode: { kind: "json", schema: apiIotwirelessResourceNotFoundExceptionSchema },
      },
      {
        on: 429,
        kind: "apiIotwirelessThrottlingException",
        decode: { kind: "json", schema: apiIotwirelessThrottlingExceptionSchema },
      },
      {
        on: 400,
        kind: "apiIotwirelessValidationException",
        decode: { kind: "json", schema: apiIotwirelessValidationExceptionSchema },
      },
    ];
  }

  export type DeleteNetworkAnalyzerConfigurationRequest = {
    configurationName: string;
  };

  export class DeleteNetworkAnalyzerConfigurationError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"apiIotwirelessConflictException", ApiIotwirelessConflictException>
      | Declared<"apiIotwirelessInternalServerException", ApiIotwirelessInternalServerException>
      | Declared<"apiIotwirelessResourceNotFoundException", ApiIotwirelessResourceNotFoundException>
      | Declared<"apiIotwirelessThrottlingException", ApiIotwirelessThrottlingException>
      | Declared<"apiIotwirelessValidationException", ApiIotwirelessValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteNetworkAnalyzerConfigurationError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 409,
        kind: "apiIotwirelessConflictException",
        decode: { kind: "json", schema: apiIotwirelessConflictExceptionSchema },
      },
      {
        on: 500,
        kind: "apiIotwirelessInternalServerException",
        decode: { kind: "json", schema: apiIotwirelessInternalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "apiIotwirelessResourceNotFoundException",
        decode: { kind: "json", schema: apiIotwirelessResourceNotFoundExceptionSchema },
      },
      {
        on: 429,
        kind: "apiIotwirelessThrottlingException",
        decode: { kind: "json", schema: apiIotwirelessThrottlingExceptionSchema },
      },
      {
        on: 400,
        kind: "apiIotwirelessValidationException",
        decode: { kind: "json", schema: apiIotwirelessValidationExceptionSchema },
      },
    ];
  }

  export type GetNetworkAnalyzerConfigurationRequest = {
    configurationName: string;
  };

  export class GetNetworkAnalyzerConfigurationError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"apiIotwirelessInternalServerException", ApiIotwirelessInternalServerException>
      | Declared<"apiIotwirelessResourceNotFoundException", ApiIotwirelessResourceNotFoundException>
      | Declared<"apiIotwirelessThrottlingException", ApiIotwirelessThrottlingException>
      | Declared<"apiIotwirelessValidationException", ApiIotwirelessValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetNetworkAnalyzerConfigurationError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "apiIotwirelessInternalServerException",
        decode: { kind: "json", schema: apiIotwirelessInternalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "apiIotwirelessResourceNotFoundException",
        decode: { kind: "json", schema: apiIotwirelessResourceNotFoundExceptionSchema },
      },
      {
        on: 429,
        kind: "apiIotwirelessThrottlingException",
        decode: { kind: "json", schema: apiIotwirelessThrottlingExceptionSchema },
      },
      {
        on: 400,
        kind: "apiIotwirelessValidationException",
        decode: { kind: "json", schema: apiIotwirelessValidationExceptionSchema },
      },
    ];
  }

  export type ListNetworkAnalyzerConfigurationsRequest = {
    maxResults?: number;
    /**
     * To retrieve the next set of results, the nextToken value from a previous response; otherwise
     * null to receive the first set of results.
     */
    nextToken?: string;
  };

  export class ListNetworkAnalyzerConfigurationsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"apiIotwirelessInternalServerException", ApiIotwirelessInternalServerException>
      | Declared<"apiIotwirelessThrottlingException", ApiIotwirelessThrottlingException>
      | Declared<"apiIotwirelessValidationException", ApiIotwirelessValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListNetworkAnalyzerConfigurationsError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "apiIotwirelessInternalServerException",
        decode: { kind: "json", schema: apiIotwirelessInternalServerExceptionSchema },
      },
      {
        on: 429,
        kind: "apiIotwirelessThrottlingException",
        decode: { kind: "json", schema: apiIotwirelessThrottlingExceptionSchema },
      },
      {
        on: 400,
        kind: "apiIotwirelessValidationException",
        decode: { kind: "json", schema: apiIotwirelessValidationExceptionSchema },
      },
    ];
  }

  export type UpdateNetworkAnalyzerConfigurationRequest = {
    configurationName: string;
    body?: NetworkAnalyzerConfigurationsRequestUpdateNetworkAnalyzerConfiguration;
  };

  export class UpdateNetworkAnalyzerConfigurationError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"apiIotwirelessInternalServerException", ApiIotwirelessInternalServerException>
      | Declared<"apiIotwirelessResourceNotFoundException", ApiIotwirelessResourceNotFoundException>
      | Declared<"apiIotwirelessThrottlingException", ApiIotwirelessThrottlingException>
      | Declared<"apiIotwirelessValidationException", ApiIotwirelessValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateNetworkAnalyzerConfigurationError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "apiIotwirelessInternalServerException",
        decode: { kind: "json", schema: apiIotwirelessInternalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "apiIotwirelessResourceNotFoundException",
        decode: { kind: "json", schema: apiIotwirelessResourceNotFoundExceptionSchema },
      },
      {
        on: 429,
        kind: "apiIotwirelessThrottlingException",
        decode: { kind: "json", schema: apiIotwirelessThrottlingExceptionSchema },
      },
      {
        on: 400,
        kind: "apiIotwirelessValidationException",
        decode: { kind: "json", schema: apiIotwirelessValidationExceptionSchema },
      },
    ];
  }
}
