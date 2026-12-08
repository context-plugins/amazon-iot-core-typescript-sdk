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
  describeEventConfigurationsResponseSchema,
  type DescribeEventConfigurationsResponse,
} from "../models/describe-event-configurations-response.js";
import {
  eventConfigurationsRequestSchema,
  type EventConfigurationsRequest,
} from "../models/event-configurations-request.js";
import {
  getResourceEventConfigurationResponseSchema,
  type GetResourceEventConfigurationResponse,
} from "../models/get-resource-event-configuration-response.js";
import { identifierTypeSchema, type IdentifierType } from "../models/identifier-type.js";
import {
  internalFailureExceptionSchema,
  type InternalFailureException,
} from "../models/internal-failure-exception.js";
import {
  invalidRequestExceptionSchema,
  type InvalidRequestException,
} from "../models/invalid-request-exception.js";
import { partnerTypeSchema, type PartnerType } from "../models/partner-type.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import type { Servers } from "../servers.js";

export class EventConfigurations {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Describe Event Configurations
   *
   * @remarks
   * Describes event configurations. Requires permission to access the DescribeEventConfigurations
   * action.
   *
   * @returns Success
   *
   * @throws {@link EventConfigurations.DescribeEventConfigurationsError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeEventConfigurations(
    options?: RequestOptions,
  ): ApiPromise<DescribeEventConfigurationsResponse, EventConfigurations.DescribeEventConfigurationsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/event-configurations"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: describeEventConfigurationsResponseSchema },
        errorFactory: EventConfigurations.DescribeEventConfigurationsError,
      },
      options,
    );
  }

  /**
   * Get Resource Event Configuration
   *
   * @remarks
   * Get the event configuration for a particular resource identifier.
   *
   * @returns Success
   *
   * @throws {@link EventConfigurations.GetResourceEventConfigurationError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getResourceEventConfiguration(
    request: EventConfigurations.GetResourceEventConfigurationRequest,
    options?: RequestOptions,
  ): ApiPromise<
    GetResourceEventConfigurationResponse,
    EventConfigurations.GetResourceEventConfigurationError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.secondary("/event-configurations/{Identifier}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "Identifier", value: request.identifier, schema: s.string() }],
        query: [
          { name: "identifierType", value: request.identifierType, schema: identifierTypeSchema },
          {
            name: "partnerType",
            value: request.partnerType,
            schema: s.optional(s.lazy(() => partnerTypeSchema)),
          },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getResourceEventConfigurationResponseSchema },
        errorFactory: EventConfigurations.GetResourceEventConfigurationError,
      },
      options,
    );
  }

  /**
   * Update Event Configurations
   *
   * @remarks
   * Updates the event configurations. Requires permission to access the UpdateEventConfigurations
   * action.
   *
   * @returns Success
   *
   * @throws {@link EventConfigurations.UpdateEventConfigurationsError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateEventConfigurations(
    request: EventConfigurations.UpdateEventConfigurationsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, EventConfigurations.UpdateEventConfigurationsError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default("/event-configurations"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => eventConfigurationsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: EventConfigurations.UpdateEventConfigurationsError,
      },
      options,
    );
  }

  /**
   * Update Resource Event Configuration
   *
   * @remarks
   * Update the event configuration for a particular resource identifier.
   *
   * @returns Success
   *
   * @throws {@link EventConfigurations.UpdateResourceEventConfigurationError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateResourceEventConfiguration(
    request: EventConfigurations.UpdateResourceEventConfigurationRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, EventConfigurations.UpdateResourceEventConfigurationError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.secondary("/event-configurations/{Identifier}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "Identifier", value: request.identifier, schema: s.string() }],
        query: [
          { name: "identifierType", value: request.identifierType, schema: identifierTypeSchema },
          {
            name: "partnerType",
            value: request.partnerType,
            schema: s.optional(s.lazy(() => partnerTypeSchema)),
          },
        ],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => getResourceEventConfigurationResponseSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: EventConfigurations.UpdateResourceEventConfigurationError,
      },
      options,
    );
  }
}

export namespace EventConfigurations {
  export class DescribeEventConfigurationsError extends ApiError {
    declare readonly payload:
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeEventConfigurationsError> = [
      {
        on: 500,
        kind: "internalFailureException",
        decode: { kind: "json", schema: internalFailureExceptionSchema },
      },
      { on: 400, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type GetResourceEventConfigurationRequest = {
    /** Resource identifier to opt in for event messaging. */
    identifier: string;
    /** Identifier type of the particular resource identifier for event configuration. */
    identifierType: IdentifierType;
    /** Partner type of the resource if the identifier type is PartnerAccountId. */
    partnerType?: PartnerType;
  };

  export class GetResourceEventConfigurationError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"apiIotwirelessInternalServerException", ApiIotwirelessInternalServerException>
      | Declared<"apiIotwirelessResourceNotFoundException", ApiIotwirelessResourceNotFoundException>
      | Declared<"apiIotwirelessThrottlingException", ApiIotwirelessThrottlingException>
      | Declared<"apiIotwirelessValidationException", ApiIotwirelessValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetResourceEventConfigurationError> = [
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

  export type UpdateEventConfigurationsRequest = {
    body?: EventConfigurationsRequest;
  };

  export class UpdateEventConfigurationsError extends ApiError {
    declare readonly payload:
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateEventConfigurationsError> = [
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

  export type UpdateResourceEventConfigurationRequest = {
    /** Resource identifier to opt in for event messaging. */
    identifier: string;
    /** Identifier type of the particular resource identifier for event configuration. */
    identifierType: IdentifierType;
    /** Partner type of the resource if the identifier type is PartnerAccountId */
    partnerType?: PartnerType;
    body?: GetResourceEventConfigurationResponse;
  };

  export class UpdateResourceEventConfigurationError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"apiIotwirelessConflictException", ApiIotwirelessConflictException>
      | Declared<"apiIotwirelessInternalServerException", ApiIotwirelessInternalServerException>
      | Declared<"apiIotwirelessResourceNotFoundException", ApiIotwirelessResourceNotFoundException>
      | Declared<"apiIotwirelessThrottlingException", ApiIotwirelessThrottlingException>
      | Declared<"apiIotwirelessValidationException", ApiIotwirelessValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateResourceEventConfigurationError> = [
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
}
