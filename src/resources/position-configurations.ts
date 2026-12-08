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
  getPositionConfigurationResponseSchema,
  type GetPositionConfigurationResponse,
} from "../models/get-position-configuration-response.js";
import {
  listPositionConfigurationsResponseSchema,
  type ListPositionConfigurationsResponse,
} from "../models/list-position-configurations-response.js";
import {
  positionConfigurationsRequestSchema,
  type PositionConfigurationsRequest,
} from "../models/position-configurations-request.js";
import {
  resourceTypeVariantUnjwsySchema,
  type ResourceTypeVariantUnjwsy,
} from "../models/resource-type-variant-unjwsy.js";
import type { Servers } from "../servers.js";

export class PositionConfigurations {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Get Position Configuration
   *
   * @remarks
   * Get position configuration for a given resource. This action is no longer supported. Calls to
   * retrieve the position configuration should use the GetResourcePosition API operation instead.
   *
   * @returns Success
   *
   * @throws {@link PositionConfigurations.GetPositionConfigurationError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   *
   * @deprecated
   */
  getPositionConfiguration(
    request: PositionConfigurations.GetPositionConfigurationRequest,
    options?: RequestOptions,
  ): ApiPromise<GetPositionConfigurationResponse, PositionConfigurations.GetPositionConfigurationError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.secondary("/position-configurations/{ResourceIdentifier}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "ResourceIdentifier", value: request.resourceIdentifier, schema: s.string() }],
        query: [
          { name: "resourceType", value: request.resourceType, schema: resourceTypeVariantUnjwsySchema },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getPositionConfigurationResponseSchema },
        errorFactory: PositionConfigurations.GetPositionConfigurationError,
      },
      options,
    );
  }

  /**
   * List Position Configurations
   *
   * @remarks
   * List position configurations for a given resource, such as positioning solvers. This action is
   * no longer supported. Calls to retrieve position information should use the GetResourcePosition
   * API operation instead.
   *
   * @returns Success
   *
   * @throws {@link PositionConfigurations.ListPositionConfigurationsError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   *
   * @deprecated
   */
  listPositionConfigurations(
    request: PositionConfigurations.ListPositionConfigurationsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListPositionConfigurationsResponse, PositionConfigurations.ListPositionConfigurationsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.secondary("/position-configurations"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          {
            name: "resourceType",
            value: request.resourceType,
            schema: s.optional(s.lazy(() => resourceTypeVariantUnjwsySchema)),
          },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listPositionConfigurationsResponseSchema },
        errorFactory: PositionConfigurations.ListPositionConfigurationsError,
      },
      options,
    );
  }

  /**
   * Put Position Configuration
   *
   * @remarks
   * Put position configuration for a given resource. This action is no longer supported. Calls to
   * update the position configuration should use the UpdateResourcePosition API operation instead.
   *
   * @returns Success
   *
   * @throws {@link PositionConfigurations.PutPositionConfigurationError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   *
   * @deprecated
   */
  putPositionConfiguration(
    request: PositionConfigurations.PutPositionConfigurationRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, PositionConfigurations.PutPositionConfigurationError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.secondary("/position-configurations/{ResourceIdentifier}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "ResourceIdentifier", value: request.resourceIdentifier, schema: s.string() }],
        query: [
          { name: "resourceType", value: request.resourceType, schema: resourceTypeVariantUnjwsySchema },
        ],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => positionConfigurationsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: PositionConfigurations.PutPositionConfigurationError,
      },
      options,
    );
  }
}

export namespace PositionConfigurations {
  export type GetPositionConfigurationRequest = {
    /** Resource identifier used in a position configuration. */
    resourceIdentifier: string;
    /** Resource type of the resource for which position configuration is retrieved. */
    resourceType: ResourceTypeVariantUnjwsy;
  };

  export class GetPositionConfigurationError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"apiIotwirelessInternalServerException", ApiIotwirelessInternalServerException>
      | Declared<"apiIotwirelessResourceNotFoundException", ApiIotwirelessResourceNotFoundException>
      | Declared<"apiIotwirelessThrottlingException", ApiIotwirelessThrottlingException>
      | Declared<"apiIotwirelessValidationException", ApiIotwirelessValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetPositionConfigurationError> = [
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

  export type ListPositionConfigurationsRequest = {
    /** Resource type for which position configurations are listed. */
    resourceType?: ResourceTypeVariantUnjwsy;
    maxResults?: number;
    /**
     * To retrieve the next set of results, the nextToken value from a previous response; otherwise
     * null to receive the first set of results.
     */
    nextToken?: string;
  };

  export class ListPositionConfigurationsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"apiIotwirelessInternalServerException", ApiIotwirelessInternalServerException>
      | Declared<"apiIotwirelessThrottlingException", ApiIotwirelessThrottlingException>
      | Declared<"apiIotwirelessValidationException", ApiIotwirelessValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListPositionConfigurationsError> = [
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

  export type PutPositionConfigurationRequest = {
    /** Resource identifier used to update the position configuration. */
    resourceIdentifier: string;
    /** Resource type of the resource for which you want to update the position configuration. */
    resourceType: ResourceTypeVariantUnjwsy;
    body?: PositionConfigurationsRequest;
  };

  export class PutPositionConfigurationError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"apiIotwirelessInternalServerException", ApiIotwirelessInternalServerException>
      | Declared<"apiIotwirelessResourceNotFoundException", ApiIotwirelessResourceNotFoundException>
      | Declared<"apiIotwirelessThrottlingException", ApiIotwirelessThrottlingException>
      | Declared<"apiIotwirelessValidationException", ApiIotwirelessValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<PutPositionConfigurationError> = [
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
