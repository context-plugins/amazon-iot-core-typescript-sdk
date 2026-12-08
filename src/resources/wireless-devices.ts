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
  createWirelessDeviceResponseSchema,
  type CreateWirelessDeviceResponse,
} from "../models/create-wireless-device-response.js";
import {
  fuotaTasksWirelessDeviceRequestSchema,
  type FuotaTasksWirelessDeviceRequest,
} from "../models/fuota-tasks-wireless-device-request.js";
import {
  getWirelessDeviceResponseSchema,
  type GetWirelessDeviceResponse,
} from "../models/get-wireless-device-response.js";
import {
  identifierTypeAwsIoTWirelessDevicesApiSchema,
  type IdentifierTypeAwsIoTWirelessDevicesApi,
} from "../models/identifier-type-aws-io-twireless-devices-api.js";
import {
  listWirelessDevicesResponseSchema,
  type ListWirelessDevicesResponse,
} from "../models/list-wireless-devices-response.js";
import {
  multicastGroupsWirelessDeviceRequestSchema,
  type MulticastGroupsWirelessDeviceRequest,
} from "../models/multicast-groups-wireless-device-request.js";
import { wirelessDeviceTypeSchema, type WirelessDeviceType } from "../models/wireless-device-type.js";
import {
  wirelessDevicesRequestUpdateWirelessDeviceSchema,
  type WirelessDevicesRequestUpdateWirelessDevice,
} from "../models/wireless-devices-request-update-wireless-device.js";
import {
  wirelessDevicesRequestSchema,
  type WirelessDevicesRequest,
} from "../models/wireless-devices-request.js";
import type { Servers } from "../servers.js";

export class WirelessDevices {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Associate Wireless Device With Fuota Task
   *
   * @remarks
   * Associate a wireless device with a FUOTA task.
   *
   * @returns Success
   *
   * @throws {@link WirelessDevices.AssociateWirelessDeviceWithFuotaTask2Error} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  associateWirelessDeviceWithFuotaTask2(
    request: WirelessDevices.AssociateWirelessDeviceWithFuotaTask2Request,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, WirelessDevices.AssociateWirelessDeviceWithFuotaTask2Error> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.secondary("/fuota-tasks/{Id}/wireless-device"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "Id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => fuotaTasksWirelessDeviceRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: WirelessDevices.AssociateWirelessDeviceWithFuotaTask2Error,
      },
      options,
    );
  }

  /**
   * Associate Wireless Device With Multicast Group
   *
   * @remarks
   * Associates a wireless device with a multicast group.
   *
   * @returns Success
   *
   * @throws {@link WirelessDevices.AssociateWirelessDeviceWithMulticastGroup2Error} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  associateWirelessDeviceWithMulticastGroup2(
    request: WirelessDevices.AssociateWirelessDeviceWithMulticastGroup2Request,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, WirelessDevices.AssociateWirelessDeviceWithMulticastGroup2Error> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.secondary("/multicast-groups/{Id}/wireless-device"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "Id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => multicastGroupsWirelessDeviceRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: WirelessDevices.AssociateWirelessDeviceWithMulticastGroup2Error,
      },
      options,
    );
  }

  /**
   * Create Wireless Device
   *
   * @remarks
   * Provisions a wireless device.
   *
   * @returns Success
   *
   * @throws {@link WirelessDevices.CreateWirelessDeviceError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createWirelessDevice(
    request: WirelessDevices.CreateWirelessDeviceRequest = {},
    options?: RequestOptions,
  ): ApiPromise<CreateWirelessDeviceResponse, WirelessDevices.CreateWirelessDeviceError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/wireless-devices"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => wirelessDevicesRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createWirelessDeviceResponseSchema },
        errorFactory: WirelessDevices.CreateWirelessDeviceError,
      },
      options,
    );
  }

  /**
   * Delete Wireless Device
   *
   * @remarks
   * Deletes a wireless device.
   *
   * @returns Success
   *
   * @throws {@link WirelessDevices.DeleteWirelessDeviceError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteWirelessDevice(
    request: WirelessDevices.DeleteWirelessDeviceRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, WirelessDevices.DeleteWirelessDeviceError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.secondary("/wireless-devices/{Id}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "Id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: WirelessDevices.DeleteWirelessDeviceError,
      },
      options,
    );
  }

  /**
   * Disassociate Wireless Device From Fuota Task
   *
   * @remarks
   * Disassociates a wireless device from a FUOTA task.
   *
   * @returns Success
   *
   * @throws {@link WirelessDevices.DisassociateWirelessDeviceFromFuotaTaskError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  disassociateWirelessDeviceFromFuotaTask(
    request: WirelessDevices.DisassociateWirelessDeviceFromFuotaTaskRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, WirelessDevices.DisassociateWirelessDeviceFromFuotaTaskError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.secondary("/fuota-tasks/{Id}/wireless-devices/{WirelessDeviceId}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "Id", value: request.id, schema: s.string() },
          { name: "WirelessDeviceId", value: request.wirelessDeviceId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: WirelessDevices.DisassociateWirelessDeviceFromFuotaTaskError,
      },
      options,
    );
  }

  /**
   * Disassociate Wireless Device From Multicast Group
   *
   * @remarks
   * Disassociates a wireless device from a multicast group.
   *
   * @returns Success
   *
   * @throws {@link WirelessDevices.DisassociateWirelessDeviceFromMulticastGroupError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  disassociateWirelessDeviceFromMulticastGroup(
    request: WirelessDevices.DisassociateWirelessDeviceFromMulticastGroupRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, WirelessDevices.DisassociateWirelessDeviceFromMulticastGroupError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.secondary("/multicast-groups/{Id}/wireless-devices/{WirelessDeviceId}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "Id", value: request.id, schema: s.string() },
          { name: "WirelessDeviceId", value: request.wirelessDeviceId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: WirelessDevices.DisassociateWirelessDeviceFromMulticastGroupError,
      },
      options,
    );
  }

  /**
   * Get Wireless Device
   *
   * @remarks
   * Gets information about a wireless device.
   *
   * @returns Success
   *
   * @throws {@link WirelessDevices.GetWirelessDeviceError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getWirelessDevice(
    request: WirelessDevices.GetWirelessDeviceRequest,
    options?: RequestOptions,
  ): ApiPromise<GetWirelessDeviceResponse, WirelessDevices.GetWirelessDeviceError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.secondary("/wireless-devices/{Identifier}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "Identifier", value: request.identifier, schema: s.string() }],
        query: [
          {
            name: "identifierType",
            value: request.identifierType,
            schema: identifierTypeAwsIoTWirelessDevicesApiSchema,
          },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getWirelessDeviceResponseSchema },
        errorFactory: WirelessDevices.GetWirelessDeviceError,
      },
      options,
    );
  }

  /**
   * List Wireless Devices
   *
   * @remarks
   * Lists the wireless devices registered to your AWS account.
   *
   * @returns Success
   *
   * @throws {@link WirelessDevices.ListWirelessDevicesError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listWirelessDevices(
    request: WirelessDevices.ListWirelessDevicesRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListWirelessDevicesResponse, WirelessDevices.ListWirelessDevicesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.secondary("/wireless-devices"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "destinationName", value: request.destinationName, schema: s.optional(s.string()) },
          { name: "deviceProfileId", value: request.deviceProfileId, schema: s.optional(s.string()) },
          { name: "serviceProfileId", value: request.serviceProfileId, schema: s.optional(s.string()) },
          {
            name: "wirelessDeviceType",
            value: request.wirelessDeviceType,
            schema: s.optional(s.lazy(() => wirelessDeviceTypeSchema)),
          },
          { name: "fuotaTaskId", value: request.fuotaTaskId, schema: s.optional(s.string()) },
          { name: "multicastGroupId", value: request.multicastGroupId, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listWirelessDevicesResponseSchema },
        errorFactory: WirelessDevices.ListWirelessDevicesError,
      },
      options,
    );
  }

  /**
   * Update Wireless Device
   *
   * @remarks
   * Updates properties of a wireless device.
   *
   * @returns Success
   *
   * @throws {@link WirelessDevices.UpdateWirelessDeviceError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateWirelessDevice(
    request: WirelessDevices.UpdateWirelessDeviceRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, WirelessDevices.UpdateWirelessDeviceError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.secondary("/wireless-devices/{Id}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "Id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => wirelessDevicesRequestUpdateWirelessDeviceSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: WirelessDevices.UpdateWirelessDeviceError,
      },
      options,
    );
  }
}

export namespace WirelessDevices {
  export type AssociateWirelessDeviceWithFuotaTask2Request = {
    id: string;
    body?: FuotaTasksWirelessDeviceRequest;
  };

  export class AssociateWirelessDeviceWithFuotaTask2Error extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"apiIotwirelessConflictException", ApiIotwirelessConflictException>
      | Declared<"apiIotwirelessInternalServerException", ApiIotwirelessInternalServerException>
      | Declared<"apiIotwirelessResourceNotFoundException", ApiIotwirelessResourceNotFoundException>
      | Declared<"apiIotwirelessThrottlingException", ApiIotwirelessThrottlingException>
      | Declared<"apiIotwirelessValidationException", ApiIotwirelessValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<AssociateWirelessDeviceWithFuotaTask2Error> = [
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

  export type AssociateWirelessDeviceWithMulticastGroup2Request = {
    id: string;
    body?: MulticastGroupsWirelessDeviceRequest;
  };

  export class AssociateWirelessDeviceWithMulticastGroup2Error extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"apiIotwirelessConflictException", ApiIotwirelessConflictException>
      | Declared<"apiIotwirelessInternalServerException", ApiIotwirelessInternalServerException>
      | Declared<"apiIotwirelessResourceNotFoundException", ApiIotwirelessResourceNotFoundException>
      | Declared<"apiIotwirelessThrottlingException", ApiIotwirelessThrottlingException>
      | Declared<"apiIotwirelessValidationException", ApiIotwirelessValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<AssociateWirelessDeviceWithMulticastGroup2Error> = [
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

  export type CreateWirelessDeviceRequest = {
    body?: WirelessDevicesRequest;
  };

  export class CreateWirelessDeviceError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"apiIotwirelessConflictException", ApiIotwirelessConflictException>
      | Declared<"apiIotwirelessInternalServerException", ApiIotwirelessInternalServerException>
      | Declared<"apiIotwirelessResourceNotFoundException", ApiIotwirelessResourceNotFoundException>
      | Declared<"apiIotwirelessThrottlingException", ApiIotwirelessThrottlingException>
      | Declared<"apiIotwirelessValidationException", ApiIotwirelessValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateWirelessDeviceError> = [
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

  export type DeleteWirelessDeviceRequest = {
    /** The ID of the resource to delete. */
    id: string;
  };

  export class DeleteWirelessDeviceError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"apiIotwirelessInternalServerException", ApiIotwirelessInternalServerException>
      | Declared<"apiIotwirelessResourceNotFoundException", ApiIotwirelessResourceNotFoundException>
      | Declared<"apiIotwirelessThrottlingException", ApiIotwirelessThrottlingException>
      | Declared<"apiIotwirelessValidationException", ApiIotwirelessValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteWirelessDeviceError> = [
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

  export type DisassociateWirelessDeviceFromFuotaTaskRequest = {
    id: string;
    wirelessDeviceId: string;
  };

  export class DisassociateWirelessDeviceFromFuotaTaskError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"apiIotwirelessConflictException", ApiIotwirelessConflictException>
      | Declared<"apiIotwirelessInternalServerException", ApiIotwirelessInternalServerException>
      | Declared<"apiIotwirelessResourceNotFoundException", ApiIotwirelessResourceNotFoundException>
      | Declared<"apiIotwirelessThrottlingException", ApiIotwirelessThrottlingException>
      | Declared<"apiIotwirelessValidationException", ApiIotwirelessValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DisassociateWirelessDeviceFromFuotaTaskError> = [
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

  export type DisassociateWirelessDeviceFromMulticastGroupRequest = {
    id: string;
    wirelessDeviceId: string;
  };

  export class DisassociateWirelessDeviceFromMulticastGroupError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"apiIotwirelessInternalServerException", ApiIotwirelessInternalServerException>
      | Declared<"apiIotwirelessResourceNotFoundException", ApiIotwirelessResourceNotFoundException>
      | Declared<"apiIotwirelessThrottlingException", ApiIotwirelessThrottlingException>
      | Declared<"apiIotwirelessValidationException", ApiIotwirelessValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DisassociateWirelessDeviceFromMulticastGroupError> = [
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

  export type GetWirelessDeviceRequest = {
    /** The identifier of the wireless device to get. */
    identifier: string;
    /** The type of identifier used in identifier. */
    identifierType: IdentifierTypeAwsIoTWirelessDevicesApi;
  };

  export class GetWirelessDeviceError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"apiIotwirelessInternalServerException", ApiIotwirelessInternalServerException>
      | Declared<"apiIotwirelessResourceNotFoundException", ApiIotwirelessResourceNotFoundException>
      | Declared<"apiIotwirelessThrottlingException", ApiIotwirelessThrottlingException>
      | Declared<"apiIotwirelessValidationException", ApiIotwirelessValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetWirelessDeviceError> = [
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

  export type ListWirelessDevicesRequest = {
    /** The maximum number of results to return in this operation. */
    maxResults?: number;
    /**
     * To retrieve the next set of results, the nextToken value from a previous response; otherwise
     * null to receive the first set of results.
     */
    nextToken?: string;
    /** A filter to list only the wireless devices that use as uplink destination. */
    destinationName?: string;
    /** A filter to list only the wireless devices that use this device profile. */
    deviceProfileId?: string;
    /** A filter to list only the wireless devices that use this service profile. */
    serviceProfileId?: string;
    /** A filter to list only the wireless devices that use this wireless device type. */
    wirelessDeviceType?: WirelessDeviceType;
    fuotaTaskId?: string;
    multicastGroupId?: string;
  };

  export class ListWirelessDevicesError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"apiIotwirelessInternalServerException", ApiIotwirelessInternalServerException>
      | Declared<"apiIotwirelessThrottlingException", ApiIotwirelessThrottlingException>
      | Declared<"apiIotwirelessValidationException", ApiIotwirelessValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListWirelessDevicesError> = [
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

  export type UpdateWirelessDeviceRequest = {
    /** The ID of the resource to update. */
    id: string;
    body?: WirelessDevicesRequestUpdateWirelessDevice;
  };

  export class UpdateWirelessDeviceError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"apiIotwirelessInternalServerException", ApiIotwirelessInternalServerException>
      | Declared<"apiIotwirelessResourceNotFoundException", ApiIotwirelessResourceNotFoundException>
      | Declared<"apiIotwirelessThrottlingException", ApiIotwirelessThrottlingException>
      | Declared<"apiIotwirelessValidationException", ApiIotwirelessValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateWirelessDeviceError> = [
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
