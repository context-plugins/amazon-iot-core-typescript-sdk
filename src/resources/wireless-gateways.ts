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
  createWirelessGatewayResponseSchema,
  type CreateWirelessGatewayResponse,
} from "../models/create-wireless-gateway-response.js";
import {
  getWirelessGatewayResponseSchema,
  type GetWirelessGatewayResponse,
} from "../models/get-wireless-gateway-response.js";
import {
  identifierTypeAwsIoTWirelessGatewaysApiSchema,
  type IdentifierTypeAwsIoTWirelessGatewaysApi,
} from "../models/identifier-type-aws-io-twireless-gateways-api.js";
import {
  listWirelessGatewaysResponseSchema,
  type ListWirelessGatewaysResponse,
} from "../models/list-wireless-gateways-response.js";
import {
  wirelessGatewaysRequestUpdateWirelessGatewaySchema,
  type WirelessGatewaysRequestUpdateWirelessGateway,
} from "../models/wireless-gateways-request-update-wireless-gateway.js";
import {
  wirelessGatewaysRequestSchema,
  type WirelessGatewaysRequest,
} from "../models/wireless-gateways-request.js";
import type { Servers } from "../servers.js";

export class WirelessGateways {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Wireless Gateway
   *
   * @remarks
   * Provisions a wireless gateway. When provisioning a wireless gateway, you might run into
   * duplication errors for the following reasons. If you specify a GatewayEui value that already
   * exists. If you used a ClientRequestToken with the same parameters within the last 10 minutes.
   * To avoid this error, make sure that you use unique identifiers and parameters for each request
   * within the specified time period.
   *
   * @returns Success
   *
   * @throws {@link WirelessGateways.CreateWirelessGatewayError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createWirelessGateway(
    request: WirelessGateways.CreateWirelessGatewayRequest = {},
    options?: RequestOptions,
  ): ApiPromise<CreateWirelessGatewayResponse, WirelessGateways.CreateWirelessGatewayError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/wireless-gateways"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => wirelessGatewaysRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createWirelessGatewayResponseSchema },
        errorFactory: WirelessGateways.CreateWirelessGatewayError,
      },
      options,
    );
  }

  /**
   * Delete Wireless Gateway
   *
   * @remarks
   * Deletes a wireless gateway. When deleting a wireless gateway, you might run into duplication
   * errors for the following reasons. If you specify a GatewayEui value that already exists. If you
   * used a ClientRequestToken with the same parameters within the last 10 minutes. To avoid this
   * error, make sure that you use unique identifiers and parameters for each request within the
   * specified time period.
   *
   * @returns Success
   *
   * @throws {@link WirelessGateways.DeleteWirelessGatewayError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteWirelessGateway(
    request: WirelessGateways.DeleteWirelessGatewayRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, WirelessGateways.DeleteWirelessGatewayError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.secondary("/wireless-gateways/{Id}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "Id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: WirelessGateways.DeleteWirelessGatewayError,
      },
      options,
    );
  }

  /**
   * Get Wireless Gateway
   *
   * @remarks
   * Gets information about a wireless gateway.
   *
   * @returns Success
   *
   * @throws {@link WirelessGateways.GetWirelessGatewayError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getWirelessGateway(
    request: WirelessGateways.GetWirelessGatewayRequest,
    options?: RequestOptions,
  ): ApiPromise<GetWirelessGatewayResponse, WirelessGateways.GetWirelessGatewayError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.secondary("/wireless-gateways/{Identifier}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "Identifier", value: request.identifier, schema: s.string() }],
        query: [
          {
            name: "identifierType",
            value: request.identifierType,
            schema: identifierTypeAwsIoTWirelessGatewaysApiSchema,
          },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getWirelessGatewayResponseSchema },
        errorFactory: WirelessGateways.GetWirelessGatewayError,
      },
      options,
    );
  }

  /**
   * List Wireless Gateways
   *
   * @remarks
   * Lists the wireless gateways registered to your AWS account.
   *
   * @returns Success
   *
   * @throws {@link WirelessGateways.ListWirelessGatewaysError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listWirelessGateways(
    request: WirelessGateways.ListWirelessGatewaysRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListWirelessGatewaysResponse, WirelessGateways.ListWirelessGatewaysError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.secondary("/wireless-gateways"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listWirelessGatewaysResponseSchema },
        errorFactory: WirelessGateways.ListWirelessGatewaysError,
      },
      options,
    );
  }

  /**
   * Update Wireless Gateway
   *
   * @remarks
   * Updates properties of a wireless gateway.
   *
   * @returns Success
   *
   * @throws {@link WirelessGateways.UpdateWirelessGatewayError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateWirelessGateway(
    request: WirelessGateways.UpdateWirelessGatewayRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, WirelessGateways.UpdateWirelessGatewayError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.secondary("/wireless-gateways/{Id}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "Id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => wirelessGatewaysRequestUpdateWirelessGatewaySchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: WirelessGateways.UpdateWirelessGatewayError,
      },
      options,
    );
  }
}

export namespace WirelessGateways {
  export type CreateWirelessGatewayRequest = {
    body?: WirelessGatewaysRequest;
  };

  export class CreateWirelessGatewayError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"apiIotwirelessConflictException", ApiIotwirelessConflictException>
      | Declared<"apiIotwirelessInternalServerException", ApiIotwirelessInternalServerException>
      | Declared<"apiIotwirelessThrottlingException", ApiIotwirelessThrottlingException>
      | Declared<"apiIotwirelessValidationException", ApiIotwirelessValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateWirelessGatewayError> = [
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

  export type DeleteWirelessGatewayRequest = {
    /** The ID of the resource to delete. */
    id: string;
  };

  export class DeleteWirelessGatewayError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"apiIotwirelessInternalServerException", ApiIotwirelessInternalServerException>
      | Declared<"apiIotwirelessResourceNotFoundException", ApiIotwirelessResourceNotFoundException>
      | Declared<"apiIotwirelessThrottlingException", ApiIotwirelessThrottlingException>
      | Declared<"apiIotwirelessValidationException", ApiIotwirelessValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteWirelessGatewayError> = [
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

  export type GetWirelessGatewayRequest = {
    /** The identifier of the wireless gateway to get. */
    identifier: string;
    /** The type of identifier used in identifier. */
    identifierType: IdentifierTypeAwsIoTWirelessGatewaysApi;
  };

  export class GetWirelessGatewayError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"apiIotwirelessInternalServerException", ApiIotwirelessInternalServerException>
      | Declared<"apiIotwirelessResourceNotFoundException", ApiIotwirelessResourceNotFoundException>
      | Declared<"apiIotwirelessThrottlingException", ApiIotwirelessThrottlingException>
      | Declared<"apiIotwirelessValidationException", ApiIotwirelessValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetWirelessGatewayError> = [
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

  export type ListWirelessGatewaysRequest = {
    /**
     * To retrieve the next set of results, the nextToken value from a previous response; otherwise
     * null to receive the first set of results.
     */
    nextToken?: string;
    /** The maximum number of results to return in this operation. */
    maxResults?: number;
  };

  export class ListWirelessGatewaysError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"apiIotwirelessInternalServerException", ApiIotwirelessInternalServerException>
      | Declared<"apiIotwirelessThrottlingException", ApiIotwirelessThrottlingException>
      | Declared<"apiIotwirelessValidationException", ApiIotwirelessValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListWirelessGatewaysError> = [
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

  export type UpdateWirelessGatewayRequest = {
    /** The ID of the resource to update. */
    id: string;
    body?: WirelessGatewaysRequestUpdateWirelessGateway;
  };

  export class UpdateWirelessGatewayError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"apiIotwirelessInternalServerException", ApiIotwirelessInternalServerException>
      | Declared<"apiIotwirelessResourceNotFoundException", ApiIotwirelessResourceNotFoundException>
      | Declared<"apiIotwirelessThrottlingException", ApiIotwirelessThrottlingException>
      | Declared<"apiIotwirelessValidationException", ApiIotwirelessValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateWirelessGatewayError> = [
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
