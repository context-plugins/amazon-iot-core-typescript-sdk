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
  listQueuedMessagesResponseSchema,
  type ListQueuedMessagesResponse,
} from "../models/list-queued-messages-response.js";
import {
  multicastGroupsDataRequestSchema,
  type MulticastGroupsDataRequest,
} from "../models/multicast-groups-data-request.js";
import {
  sendDataToMulticastGroupResponseSchema,
  type SendDataToMulticastGroupResponse,
} from "../models/send-data-to-multicast-group-response.js";
import {
  sendDataToWirelessDeviceResponseSchema,
  type SendDataToWirelessDeviceResponse,
} from "../models/send-data-to-wireless-device-response.js";
import { wirelessDeviceTypeSchema, type WirelessDeviceType } from "../models/wireless-device-type.js";
import {
  wirelessDevicesDataRequestSchema,
  type WirelessDevicesDataRequest,
} from "../models/wireless-devices-data-request.js";
import type { Servers } from "../servers.js";

export class Data {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Delete Queued Messages
   *
   * @remarks
   * Remove queued messages from the downlink queue.
   *
   * @returns Success
   *
   * @throws {@link Data.DeleteQueuedMessagesError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteQueuedMessages(
    request: Data.DeleteQueuedMessagesRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Data.DeleteQueuedMessagesError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.secondary("/wireless-devices/{Id}/data"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "Id", value: request.id, schema: s.string() }],
        query: [
          { name: "messageId", value: request.messageId, schema: s.string() },
          {
            name: "WirelessDeviceType",
            value: request.wirelessDeviceType,
            schema: s.optional(s.lazy(() => wirelessDeviceTypeSchema)),
          },
        ],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Data.DeleteQueuedMessagesError,
      },
      options,
    );
  }

  /**
   * List Queued Messages
   *
   * @remarks
   * List queued messages in the downlink queue.
   *
   * @returns Success
   *
   * @throws {@link Data.ListQueuedMessagesError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listQueuedMessages(
    request: Data.ListQueuedMessagesRequest,
    options?: RequestOptions,
  ): ApiPromise<ListQueuedMessagesResponse, Data.ListQueuedMessagesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.secondary("/wireless-devices/{Id}/data"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "Id", value: request.id, schema: s.string() }],
        query: [
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          {
            name: "WirelessDeviceType",
            value: request.wirelessDeviceType,
            schema: s.optional(s.lazy(() => wirelessDeviceTypeSchema)),
          },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listQueuedMessagesResponseSchema },
        errorFactory: Data.ListQueuedMessagesError,
      },
      options,
    );
  }

  /**
   * Send Data To Multicast Group
   *
   * @remarks
   * Sends the specified data to a multicast group.
   *
   * @returns Success
   *
   * @throws {@link Data.SendDataToMulticastGroupError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  sendDataToMulticastGroup(
    request: Data.SendDataToMulticastGroupRequest,
    options?: RequestOptions,
  ): ApiPromise<SendDataToMulticastGroupResponse, Data.SendDataToMulticastGroupError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/multicast-groups/{Id}/data"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "Id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => multicastGroupsDataRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: sendDataToMulticastGroupResponseSchema },
        errorFactory: Data.SendDataToMulticastGroupError,
      },
      options,
    );
  }

  /**
   * Send Data To Wireless Device
   *
   * @remarks
   * Sends a decrypted application data frame to a device.
   *
   * @returns Success
   *
   * @throws {@link Data.SendDataToWirelessDeviceError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  sendDataToWirelessDevice(
    request: Data.SendDataToWirelessDeviceRequest,
    options?: RequestOptions,
  ): ApiPromise<SendDataToWirelessDeviceResponse, Data.SendDataToWirelessDeviceError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/wireless-devices/{Id}/data"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "Id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => wirelessDevicesDataRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: sendDataToWirelessDeviceResponseSchema },
        errorFactory: Data.SendDataToWirelessDeviceError,
      },
      options,
    );
  }
}

export namespace Data {
  export type DeleteQueuedMessagesRequest = {
    /** The ID of a given wireless device for which downlink messages will be deleted. */
    id: string;
    /**
     * If message ID is "*", it cleares the entire downlink queue for a given device, specified by
     * the wireless device ID. Otherwise, the downlink message with the specified message ID will be
     * deleted.
     */
    messageId: string;
    /** The wireless device type, which can be either Sidewalk or LoRaWAN. */
    wirelessDeviceType?: WirelessDeviceType;
  };

  export class DeleteQueuedMessagesError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"apiIotwirelessInternalServerException", ApiIotwirelessInternalServerException>
      | Declared<"apiIotwirelessResourceNotFoundException", ApiIotwirelessResourceNotFoundException>
      | Declared<"apiIotwirelessThrottlingException", ApiIotwirelessThrottlingException>
      | Declared<"apiIotwirelessValidationException", ApiIotwirelessValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteQueuedMessagesError> = [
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

  export type ListQueuedMessagesRequest = {
    /** The ID of a given wireless device which the downlink message packets are being sent. */
    id: string;
    /**
     * To retrieve the next set of results, the nextToken value from a previous response; otherwise
     * null to receive the first set of results.
     */
    nextToken?: string;
    /** The maximum number of results to return in this operation. */
    maxResults?: number;
    /** The wireless device type, whic can be either Sidewalk or LoRaWAN. */
    wirelessDeviceType?: WirelessDeviceType;
  };

  export class ListQueuedMessagesError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"apiIotwirelessInternalServerException", ApiIotwirelessInternalServerException>
      | Declared<"apiIotwirelessResourceNotFoundException", ApiIotwirelessResourceNotFoundException>
      | Declared<"apiIotwirelessThrottlingException", ApiIotwirelessThrottlingException>
      | Declared<"apiIotwirelessValidationException", ApiIotwirelessValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListQueuedMessagesError> = [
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

  export type SendDataToMulticastGroupRequest = {
    id: string;
    body?: MulticastGroupsDataRequest;
  };

  export class SendDataToMulticastGroupError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"apiIotwirelessConflictException", ApiIotwirelessConflictException>
      | Declared<"apiIotwirelessInternalServerException", ApiIotwirelessInternalServerException>
      | Declared<"apiIotwirelessResourceNotFoundException", ApiIotwirelessResourceNotFoundException>
      | Declared<"apiIotwirelessThrottlingException", ApiIotwirelessThrottlingException>
      | Declared<"apiIotwirelessValidationException", ApiIotwirelessValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<SendDataToMulticastGroupError> = [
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

  export type SendDataToWirelessDeviceRequest = {
    /** The ID of the wireless device to receive the data. */
    id: string;
    body?: WirelessDevicesDataRequest;
  };

  export class SendDataToWirelessDeviceError extends ApiError {
    declare readonly payload:
      | Declared<"apiIotwirelessInternalServerException", ApiIotwirelessInternalServerException>
      | Declared<"apiIotwirelessResourceNotFoundException", ApiIotwirelessResourceNotFoundException>
      | Declared<"apiIotwirelessThrottlingException", ApiIotwirelessThrottlingException>
      | Declared<"apiIotwirelessValidationException", ApiIotwirelessValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<SendDataToWirelessDeviceError> = [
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
