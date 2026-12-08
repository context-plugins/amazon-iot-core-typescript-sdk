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
  getWirelessDeviceImportTaskResponseSchema,
  type GetWirelessDeviceImportTaskResponse,
} from "../models/get-wireless-device-import-task-response.js";
import {
  listDevicesForWirelessDeviceImportTaskResponseSchema,
  type ListDevicesForWirelessDeviceImportTaskResponse,
} from "../models/list-devices-for-wireless-device-import-task-response.js";
import {
  listWirelessDeviceImportTasksResponseSchema,
  type ListWirelessDeviceImportTasksResponse,
} from "../models/list-wireless-device-import-tasks-response.js";
import {
  startWirelessDeviceImportTaskResponseSchema,
  type StartWirelessDeviceImportTaskResponse,
} from "../models/start-wireless-device-import-task-response.js";
import {
  statusListDevicesForWirelessDeviceImportTaskSchema,
  type StatusListDevicesForWirelessDeviceImportTask,
} from "../models/status-list-devices-for-wireless-device-import-task.js";
import {
  wirelessDeviceImportTaskRequestStartWirelessDeviceImportTaskSchema,
  type WirelessDeviceImportTaskRequestStartWirelessDeviceImportTask,
} from "../models/wireless-device-import-task-request-start-wireless-device-import-task.js";
import {
  wirelessDeviceImportTaskRequestSchema,
  type WirelessDeviceImportTaskRequest,
} from "../models/wireless-device-import-task-request.js";
import type { Servers } from "../servers.js";

export class WirelessDeviceImportTaskApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Delete Wireless Device Import Task
   *
   * @remarks
   * Delete an import task.
   *
   * @returns Success
   *
   * @throws {@link WirelessDeviceImportTaskApi.DeleteWirelessDeviceImportTaskError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteWirelessDeviceImportTask(
    request: WirelessDeviceImportTaskApi.DeleteWirelessDeviceImportTaskRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, WirelessDeviceImportTaskApi.DeleteWirelessDeviceImportTaskError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.secondary("/wireless_device_import_task/{Id}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "Id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: WirelessDeviceImportTaskApi.DeleteWirelessDeviceImportTaskError,
      },
      options,
    );
  }

  /**
   * Get Wireless Device Import Task
   *
   * @remarks
   * Get information about an import task and count of device onboarding summary information for the
   * import task.
   *
   * @returns Success
   *
   * @throws {@link WirelessDeviceImportTaskApi.GetWirelessDeviceImportTaskError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getWirelessDeviceImportTask(
    request: WirelessDeviceImportTaskApi.GetWirelessDeviceImportTaskRequest,
    options?: RequestOptions,
  ): ApiPromise<
    GetWirelessDeviceImportTaskResponse,
    WirelessDeviceImportTaskApi.GetWirelessDeviceImportTaskError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.secondary("/wireless_device_import_task/{Id}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "Id", value: request.id, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getWirelessDeviceImportTaskResponseSchema },
        errorFactory: WirelessDeviceImportTaskApi.GetWirelessDeviceImportTaskError,
      },
      options,
    );
  }

  /**
   * List Devices For Wireless Device Import Task
   *
   * @remarks
   * List the Sidewalk devices in an import task and their onboarding status.
   *
   * @returns Success
   *
   * @throws {@link WirelessDeviceImportTaskApi.ListDevicesForWirelessDeviceImportTaskError} when
   * the API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listDevicesForWirelessDeviceImportTask(
    request: WirelessDeviceImportTaskApi.ListDevicesForWirelessDeviceImportTaskRequest,
    options?: RequestOptions,
  ): ApiPromise<
    ListDevicesForWirelessDeviceImportTaskResponse,
    WirelessDeviceImportTaskApi.ListDevicesForWirelessDeviceImportTaskError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.secondary("/wireless_device_import_task"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "id", value: request.id, schema: s.string() },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          {
            name: "status",
            value: request.status,
            schema: s.optional(s.lazy(() => statusListDevicesForWirelessDeviceImportTaskSchema)),
          },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listDevicesForWirelessDeviceImportTaskResponseSchema },
        errorFactory: WirelessDeviceImportTaskApi.ListDevicesForWirelessDeviceImportTaskError,
      },
      options,
    );
  }

  /**
   * List Wireless Device Import Tasks
   *
   * @remarks
   * List of import tasks and summary information of onboarding status of devices in each import
   * task.
   *
   * @returns Success
   *
   * @throws {@link WirelessDeviceImportTaskApi.ListWirelessDeviceImportTasks2Error} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listWirelessDeviceImportTasks2(
    request: WirelessDeviceImportTaskApi.ListWirelessDeviceImportTasks2Request = {},
    options?: RequestOptions,
  ): ApiPromise<
    ListWirelessDeviceImportTasksResponse,
    WirelessDeviceImportTaskApi.ListWirelessDeviceImportTasks2Error
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.secondary("/wireless_device_import_tasks"),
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
        success: { kind: "json", schema: listWirelessDeviceImportTasksResponseSchema },
        errorFactory: WirelessDeviceImportTaskApi.ListWirelessDeviceImportTasks2Error,
      },
      options,
    );
  }

  /**
   * Start Wireless Device Import Task
   *
   * @remarks
   * Start import task for provisioning Sidewalk devices in bulk using an S3 CSV file.
   *
   * @returns Success
   *
   * @throws {@link WirelessDeviceImportTaskApi.StartWirelessDeviceImportTaskError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  startWirelessDeviceImportTask(
    request: WirelessDeviceImportTaskApi.StartWirelessDeviceImportTaskRequest = {},
    options?: RequestOptions,
  ): ApiPromise<
    StartWirelessDeviceImportTaskResponse,
    WirelessDeviceImportTaskApi.StartWirelessDeviceImportTaskError
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/wireless_device_import_task"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(
            s.lazy(() => wirelessDeviceImportTaskRequestStartWirelessDeviceImportTaskSchema),
          ),
        },
      },
      {
        success: { kind: "json", schema: startWirelessDeviceImportTaskResponseSchema },
        errorFactory: WirelessDeviceImportTaskApi.StartWirelessDeviceImportTaskError,
      },
      options,
    );
  }

  /**
   * Update Wireless Device Import Task
   *
   * @remarks
   * Update an import task to add more devices to the task.
   *
   * @returns Success
   *
   * @throws {@link WirelessDeviceImportTaskApi.UpdateWirelessDeviceImportTaskError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateWirelessDeviceImportTask(
    request: WirelessDeviceImportTaskApi.UpdateWirelessDeviceImportTaskRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, WirelessDeviceImportTaskApi.UpdateWirelessDeviceImportTaskError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.secondary("/wireless_device_import_task/{Id}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "Id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => wirelessDeviceImportTaskRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: WirelessDeviceImportTaskApi.UpdateWirelessDeviceImportTaskError,
      },
      options,
    );
  }
}

export namespace WirelessDeviceImportTaskApi {
  export type DeleteWirelessDeviceImportTaskRequest = {
    /** The unique identifier of the import task to be deleted. */
    id: string;
  };

  export class DeleteWirelessDeviceImportTaskError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"apiIotwirelessConflictException", ApiIotwirelessConflictException>
      | Declared<"apiIotwirelessInternalServerException", ApiIotwirelessInternalServerException>
      | Declared<"apiIotwirelessResourceNotFoundException", ApiIotwirelessResourceNotFoundException>
      | Declared<"apiIotwirelessThrottlingException", ApiIotwirelessThrottlingException>
      | Declared<"apiIotwirelessValidationException", ApiIotwirelessValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteWirelessDeviceImportTaskError> = [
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

  export type GetWirelessDeviceImportTaskRequest = {
    /** The identifier of the import task for which information is requested. */
    id: string;
  };

  export class GetWirelessDeviceImportTaskError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"apiIotwirelessConflictException", ApiIotwirelessConflictException>
      | Declared<"apiIotwirelessInternalServerException", ApiIotwirelessInternalServerException>
      | Declared<"apiIotwirelessResourceNotFoundException", ApiIotwirelessResourceNotFoundException>
      | Declared<"apiIotwirelessThrottlingException", ApiIotwirelessThrottlingException>
      | Declared<"apiIotwirelessValidationException", ApiIotwirelessValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetWirelessDeviceImportTaskError> = [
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

  export type ListDevicesForWirelessDeviceImportTaskRequest = {
    /** The identifier of the import task for which wireless devices are listed. */
    id: string;
    maxResults?: number;
    /**
     * To retrieve the next set of results, the nextToken value from a previous response; otherwise
     * null to receive the first set of results.
     */
    nextToken?: string;
    /** The status of the devices in the import task. */
    status?: StatusListDevicesForWirelessDeviceImportTask;
  };

  export class ListDevicesForWirelessDeviceImportTaskError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"apiIotwirelessConflictException", ApiIotwirelessConflictException>
      | Declared<"apiIotwirelessInternalServerException", ApiIotwirelessInternalServerException>
      | Declared<"apiIotwirelessResourceNotFoundException", ApiIotwirelessResourceNotFoundException>
      | Declared<"apiIotwirelessThrottlingException", ApiIotwirelessThrottlingException>
      | Declared<"apiIotwirelessValidationException", ApiIotwirelessValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListDevicesForWirelessDeviceImportTaskError> = [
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

  export type ListWirelessDeviceImportTasks2Request = {
    maxResults?: number;
    /**
     * To retrieve the next set of results, the nextToken value from a previous response; otherwise
     * null to receive the first set of results.
     */
    nextToken?: string;
  };

  export class ListWirelessDeviceImportTasks2Error extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"apiIotwirelessConflictException", ApiIotwirelessConflictException>
      | Declared<"apiIotwirelessInternalServerException", ApiIotwirelessInternalServerException>
      | Declared<"apiIotwirelessResourceNotFoundException", ApiIotwirelessResourceNotFoundException>
      | Declared<"apiIotwirelessThrottlingException", ApiIotwirelessThrottlingException>
      | Declared<"apiIotwirelessValidationException", ApiIotwirelessValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListWirelessDeviceImportTasks2Error> = [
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

  export type StartWirelessDeviceImportTaskRequest = {
    body?: WirelessDeviceImportTaskRequestStartWirelessDeviceImportTask;
  };

  export class StartWirelessDeviceImportTaskError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"apiIotwirelessConflictException", ApiIotwirelessConflictException>
      | Declared<"apiIotwirelessInternalServerException", ApiIotwirelessInternalServerException>
      | Declared<"apiIotwirelessResourceNotFoundException", ApiIotwirelessResourceNotFoundException>
      | Declared<"apiIotwirelessThrottlingException", ApiIotwirelessThrottlingException>
      | Declared<"apiIotwirelessValidationException", ApiIotwirelessValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<StartWirelessDeviceImportTaskError> = [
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

  export type UpdateWirelessDeviceImportTaskRequest = {
    /** The identifier of the import task to be updated. */
    id: string;
    body?: WirelessDeviceImportTaskRequest;
  };

  export class UpdateWirelessDeviceImportTaskError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"apiIotwirelessConflictException", ApiIotwirelessConflictException>
      | Declared<"apiIotwirelessInternalServerException", ApiIotwirelessInternalServerException>
      | Declared<"apiIotwirelessResourceNotFoundException", ApiIotwirelessResourceNotFoundException>
      | Declared<"apiIotwirelessThrottlingException", ApiIotwirelessThrottlingException>
      | Declared<"apiIotwirelessValidationException", ApiIotwirelessValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateWirelessDeviceImportTaskError> = [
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
