import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  apiIotdeviceadvisorConflictExceptionSchema,
  type ApiIotdeviceadvisorConflictException,
} from "../models/api-iotdeviceadvisor-conflict-exception.js";
import {
  apiIotdeviceadvisorInternalServerExceptionSchema,
  type ApiIotdeviceadvisorInternalServerException,
} from "../models/api-iotdeviceadvisor-internal-server-exception.js";
import {
  apiIotdeviceadvisorResourceNotFoundExceptionSchema,
  type ApiIotdeviceadvisorResourceNotFoundException,
} from "../models/api-iotdeviceadvisor-resource-not-found-exception.js";
import {
  apiIotdeviceadvisorValidationExceptionSchema,
  type ApiIotdeviceadvisorValidationException,
} from "../models/api-iotdeviceadvisor-validation-exception.js";
import { getSuiteRunResponseSchema, type GetSuiteRunResponse } from "../models/get-suite-run-response.js";
import {
  listSuiteRunsResponseSchema,
  type ListSuiteRunsResponse,
} from "../models/list-suite-runs-response.js";
import {
  startSuiteRunResponseSchema,
  type StartSuiteRunResponse,
} from "../models/start-suite-run-response.js";
import {
  suiteDefinitionsSuiteRunsRequestSchema,
  type SuiteDefinitionsSuiteRunsRequest,
} from "../models/suite-definitions-suite-runs-request.js";
import type { Servers } from "../servers.js";

export class Suiteruns {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Get Suite Run
   *
   * @remarks
   * Gets information about a Device Advisor test suite run. Requires permission to access the
   * GetSuiteRun action.
   *
   * @returns Success
   *
   * @throws {@link Suiteruns.GetSuiteRunError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getSuiteRun(
    request: Suiteruns.GetSuiteRunRequest,
    options?: RequestOptions,
  ): ApiPromise<GetSuiteRunResponse, Suiteruns.GetSuiteRunError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.quinary("/suiteDefinitions/{suiteDefinitionId}/suiteRuns/{suiteRunId}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "suiteDefinitionId", value: request.suiteDefinitionId, schema: s.string() },
          { name: "suiteRunId", value: request.suiteRunId, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getSuiteRunResponseSchema },
        errorFactory: Suiteruns.GetSuiteRunError,
      },
      options,
    );
  }

  /**
   * List Suite Runs
   *
   * @remarks
   * Lists runs of the specified Device Advisor test suite. You can list all runs of the test suite,
   * or the runs of a specific version of the test suite. Requires permission to access the
   * ListSuiteRuns action.
   *
   * @returns Success
   *
   * @throws {@link Suiteruns.ListSuiteRunsError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listSuiteRuns(
    request: Suiteruns.ListSuiteRunsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListSuiteRunsResponse, Suiteruns.ListSuiteRunsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.quinary("/suiteRuns"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "suiteDefinitionId", value: request.suiteDefinitionId, schema: s.optional(s.string()) },
          {
            name: "suiteDefinitionVersion",
            value: request.suiteDefinitionVersion,
            schema: s.optional(s.string()),
          },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listSuiteRunsResponseSchema },
        errorFactory: Suiteruns.ListSuiteRunsError,
      },
      options,
    );
  }

  /**
   * Start Suite Run
   *
   * @remarks
   * Starts a Device Advisor test suite run. Requires permission to access the StartSuiteRun action.
   *
   * @returns Success
   *
   * @throws {@link Suiteruns.StartSuiteRunError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  startSuiteRun(
    request: Suiteruns.StartSuiteRunRequest,
    options?: RequestOptions,
  ): ApiPromise<StartSuiteRunResponse, Suiteruns.StartSuiteRunError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.quinary("/suiteDefinitions/{suiteDefinitionId}/suiteRuns"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "suiteDefinitionId", value: request.suiteDefinitionId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => suiteDefinitionsSuiteRunsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: startSuiteRunResponseSchema },
        errorFactory: Suiteruns.StartSuiteRunError,
      },
      options,
    );
  }
}

export namespace Suiteruns {
  export type GetSuiteRunRequest = {
    /** Suite definition ID for the test suite run. */
    suiteDefinitionId: string;
    /** Suite run ID for the test suite run. */
    suiteRunId: string;
  };

  export class GetSuiteRunError extends ApiError {
    declare readonly payload:
      | Declared<"apiIotdeviceadvisorInternalServerException", ApiIotdeviceadvisorInternalServerException>
      | Declared<"apiIotdeviceadvisorResourceNotFoundException", ApiIotdeviceadvisorResourceNotFoundException>
      | Declared<"apiIotdeviceadvisorValidationException", ApiIotdeviceadvisorValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetSuiteRunError> = [
      {
        on: 500,
        kind: "apiIotdeviceadvisorInternalServerException",
        decode: { kind: "json", schema: apiIotdeviceadvisorInternalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "apiIotdeviceadvisorResourceNotFoundException",
        decode: { kind: "json", schema: apiIotdeviceadvisorResourceNotFoundExceptionSchema },
      },
      {
        on: 400,
        kind: "apiIotdeviceadvisorValidationException",
        decode: { kind: "json", schema: apiIotdeviceadvisorValidationExceptionSchema },
      },
    ];
  }

  export type ListSuiteRunsRequest = {
    /** Lists the test suite runs of the specified test suite based on suite definition ID. */
    suiteDefinitionId?: string;
    /**
     * Must be passed along with suiteDefinitionId. Lists the test suite runs of the specified test
     * suite based on suite definition version.
     */
    suiteDefinitionVersion?: string;
    /** The maximum number of results to return at once. */
    maxResults?: number;
    /** A token to retrieve the next set of results. */
    nextToken?: string;
  };

  export class ListSuiteRunsError extends ApiError {
    declare readonly payload:
      | Declared<"apiIotdeviceadvisorInternalServerException", ApiIotdeviceadvisorInternalServerException>
      | Declared<"apiIotdeviceadvisorValidationException", ApiIotdeviceadvisorValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListSuiteRunsError> = [
      {
        on: 500,
        kind: "apiIotdeviceadvisorInternalServerException",
        decode: { kind: "json", schema: apiIotdeviceadvisorInternalServerExceptionSchema },
      },
      {
        on: 400,
        kind: "apiIotdeviceadvisorValidationException",
        decode: { kind: "json", schema: apiIotdeviceadvisorValidationExceptionSchema },
      },
    ];
  }

  export type StartSuiteRunRequest = {
    /** Suite definition ID of the test suite. */
    suiteDefinitionId: string;
    body?: SuiteDefinitionsSuiteRunsRequest;
  };

  export class StartSuiteRunError extends ApiError {
    declare readonly payload:
      | Declared<"apiIotdeviceadvisorConflictException", ApiIotdeviceadvisorConflictException>
      | Declared<"apiIotdeviceadvisorInternalServerException", ApiIotdeviceadvisorInternalServerException>
      | Undeclared;

    static readonly errors: ErrorDecoders<StartSuiteRunError> = [
      {
        on: 400,
        kind: "apiIotdeviceadvisorConflictException",
        decode: { kind: "json", schema: apiIotdeviceadvisorConflictExceptionSchema },
      },
      {
        on: 500,
        kind: "apiIotdeviceadvisorInternalServerException",
        decode: { kind: "json", schema: apiIotdeviceadvisorInternalServerExceptionSchema },
      },
    ];
  }
}
