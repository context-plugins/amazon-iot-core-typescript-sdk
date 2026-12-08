import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  actionTypeListMitigationActionsSchema,
  type ActionTypeListMitigationActions,
} from "../models/action-type-list-mitigation-actions.js";
import {
  createMitigationActionResponseSchema,
  type CreateMitigationActionResponse,
} from "../models/create-mitigation-action-response.js";
import {
  describeMitigationActionResponseSchema,
  type DescribeMitigationActionResponse,
} from "../models/describe-mitigation-action-response.js";
import {
  internalFailureExceptionSchema,
  type InternalFailureException,
} from "../models/internal-failure-exception.js";
import {
  invalidRequestExceptionSchema,
  type InvalidRequestException,
} from "../models/invalid-request-exception.js";
import {
  limitExceededExceptionSchema,
  type LimitExceededException,
} from "../models/limit-exceeded-exception.js";
import {
  listMitigationActionsResponseSchema,
  type ListMitigationActionsResponse,
} from "../models/list-mitigation-actions-response.js";
import {
  mitigationactionsActionsRequestUpdateMitigationActionSchema,
  type MitigationactionsActionsRequestUpdateMitigationAction,
} from "../models/mitigationactions-actions-request-update-mitigation-action.js";
import {
  mitigationactionsActionsRequestSchema,
  type MitigationactionsActionsRequest,
} from "../models/mitigationactions-actions-request.js";
import {
  resourceAlreadyExistsExceptionSchema,
  type ResourceAlreadyExistsException,
} from "../models/resource-already-exists-exception.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import {
  updateMitigationActionResponseSchema,
  type UpdateMitigationActionResponse,
} from "../models/update-mitigation-action-response.js";
import type { Servers } from "../servers.js";

export class Mitigationactions {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Mitigation Action
   *
   * @remarks
   * Defines an action that can be applied to audit findings by using
   * StartAuditMitigationActionsTask. Only certain types of mitigation actions can be applied to
   * specific check names. For more information, see Mitigation actions. Each mitigation action can
   * apply only one type of change. Requires permission to access the CreateMitigationAction action.
   *
   * @returns Success
   *
   * @throws {@link Mitigationactions.CreateMitigationActionError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createMitigationAction(
    request: Mitigationactions.CreateMitigationActionRequest,
    options?: RequestOptions,
  ): ApiPromise<CreateMitigationActionResponse, Mitigationactions.CreateMitigationActionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/mitigationactions/actions/{actionName}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "actionName", value: request.actionName, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => mitigationactionsActionsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createMitigationActionResponseSchema },
        errorFactory: Mitigationactions.CreateMitigationActionError,
      },
      options,
    );
  }

  /**
   * Delete Mitigation Action
   *
   * @remarks
   * Deletes a defined mitigation action from your Amazon Web Services accounts. Requires permission
   * to access the DeleteMitigationAction action.
   *
   * @returns Success
   *
   * @throws {@link Mitigationactions.DeleteMitigationActionError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteMitigationAction(
    request: Mitigationactions.DeleteMitigationActionRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Mitigationactions.DeleteMitigationActionError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/mitigationactions/actions/{actionName}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "actionName", value: request.actionName, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Mitigationactions.DeleteMitigationActionError,
      },
      options,
    );
  }

  /**
   * Describe Mitigation Action
   *
   * @remarks
   * Gets information about a mitigation action. Requires permission to access the
   * DescribeMitigationAction action.
   *
   * @returns Success
   *
   * @throws {@link Mitigationactions.DescribeMitigationActionError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeMitigationAction(
    request: Mitigationactions.DescribeMitigationActionRequest,
    options?: RequestOptions,
  ): ApiPromise<DescribeMitigationActionResponse, Mitigationactions.DescribeMitigationActionError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/mitigationactions/actions/{actionName}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "actionName", value: request.actionName, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: describeMitigationActionResponseSchema },
        errorFactory: Mitigationactions.DescribeMitigationActionError,
      },
      options,
    );
  }

  /**
   * List Mitigation Actions
   *
   * @remarks
   * Gets a list of all mitigation actions that match the specified filter criteria. Requires
   * permission to access the ListMitigationActions action.
   *
   * @returns Success
   *
   * @throws {@link Mitigationactions.ListMitigationActionsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listMitigationActions(
    request: Mitigationactions.ListMitigationActionsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListMitigationActionsResponse, Mitigationactions.ListMitigationActionsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/mitigationactions/actions"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          {
            name: "actionType",
            value: request.actionType,
            schema: s.optional(s.lazy(() => actionTypeListMitigationActionsSchema)),
          },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listMitigationActionsResponseSchema },
        errorFactory: Mitigationactions.ListMitigationActionsError,
      },
      options,
    );
  }

  /**
   * Update Mitigation Action
   *
   * @remarks
   * Updates the definition for the specified mitigation action. Requires permission to access the
   * UpdateMitigationAction action.
   *
   * @returns Success
   *
   * @throws {@link Mitigationactions.UpdateMitigationActionError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateMitigationAction(
    request: Mitigationactions.UpdateMitigationActionRequest,
    options?: RequestOptions,
  ): ApiPromise<UpdateMitigationActionResponse, Mitigationactions.UpdateMitigationActionError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default("/mitigationactions/actions/{actionName}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "actionName", value: request.actionName, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => mitigationactionsActionsRequestUpdateMitigationActionSchema)),
        },
      },
      {
        success: { kind: "json", schema: updateMitigationActionResponseSchema },
        errorFactory: Mitigationactions.UpdateMitigationActionError,
      },
      options,
    );
  }
}

export namespace Mitigationactions {
  export type CreateMitigationActionRequest = {
    /**
     * A friendly name for the action. Choose a friendly name that accurately describes the action
     * (for example, EnableLoggingAction).
     */
    actionName: string;
    body?: MitigationactionsActionsRequest;
  };

  export class CreateMitigationActionError extends ApiError {
    declare readonly payload:
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"limitExceededException", LimitExceededException>
      | Declared<"resourceAlreadyExistsException", ResourceAlreadyExistsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateMitigationActionError> = [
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
        on: 410,
        kind: "limitExceededException",
        decode: { kind: "json", schema: limitExceededExceptionSchema },
      },
      {
        on: 409,
        kind: "resourceAlreadyExistsException",
        decode: { kind: "json", schema: resourceAlreadyExistsExceptionSchema },
      },
    ];
  }

  export type DeleteMitigationActionRequest = {
    /** The name of the mitigation action that you want to delete. */
    actionName: string;
  };

  export class DeleteMitigationActionError extends ApiError {
    declare readonly payload:
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteMitigationActionError> = [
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

  export type DescribeMitigationActionRequest = {
    /** The friendly name that uniquely identifies the mitigation action. */
    actionName: string;
  };

  export class DescribeMitigationActionError extends ApiError {
    declare readonly payload:
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeMitigationActionError> = [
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
    ];
  }

  export type ListMitigationActionsRequest = {
    /** Specify a value to limit the result to mitigation actions with a specific action type. */
    actionType?: ActionTypeListMitigationActions;
    /** The maximum number of results to return at one time. The default is 25. */
    maxResults?: number;
    /** The token for the next set of results. */
    nextToken?: string;
  };

  export class ListMitigationActionsError extends ApiError {
    declare readonly payload:
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListMitigationActionsError> = [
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

  export type UpdateMitigationActionRequest = {
    /**
     * The friendly name for the mitigation action. You cannot change the name by using
     * UpdateMitigationAction. Instead, you must delete and recreate the mitigation action with the
     * new name.
     */
    actionName: string;
    body?: MitigationactionsActionsRequestUpdateMitigationAction;
  };

  export class UpdateMitigationActionError extends ApiError {
    declare readonly payload:
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateMitigationActionError> = [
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
    ];
  }
}
