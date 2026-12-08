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
  associateAwsAccountWithPartnerAccountResponseSchema,
  type AssociateAwsAccountWithPartnerAccountResponse,
} from "../models/associate-aws-account-with-partner-account-response.js";
import {
  getPartnerAccountResponseSchema,
  type GetPartnerAccountResponse,
} from "../models/get-partner-account-response.js";
import {
  listPartnerAccountsResponseSchema,
  type ListPartnerAccountsResponse,
} from "../models/list-partner-accounts-response.js";
import {
  partnerAccountsRequestUpdatePartnerAccountSchema,
  type PartnerAccountsRequestUpdatePartnerAccount,
} from "../models/partner-accounts-request-update-partner-account.js";
import {
  partnerAccountsRequestSchema,
  type PartnerAccountsRequest,
} from "../models/partner-accounts-request.js";
import { partnerTypeSchema, type PartnerType } from "../models/partner-type.js";
import type { Servers } from "../servers.js";

export class PartnerAccounts {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Associate Aws Account With Partner Account
   *
   * @remarks
   * Associates a partner account with your AWS account.
   *
   * @returns Success
   *
   * @throws {@link PartnerAccounts.AssociateAwsAccountWithPartnerAccountError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  associateAwsAccountWithPartnerAccount(
    request: PartnerAccounts.AssociateAwsAccountWithPartnerAccountRequest = {},
    options?: RequestOptions,
  ): ApiPromise<
    AssociateAwsAccountWithPartnerAccountResponse,
    PartnerAccounts.AssociateAwsAccountWithPartnerAccountError
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/partner-accounts"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => partnerAccountsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: associateAwsAccountWithPartnerAccountResponseSchema },
        errorFactory: PartnerAccounts.AssociateAwsAccountWithPartnerAccountError,
      },
      options,
    );
  }

  /**
   * Disassociate Aws Account From Partner Account
   *
   * @remarks
   * Disassociates your AWS account from a partner account. If PartnerAccountId and PartnerType are
   * null, disassociates your AWS account from all partner accounts.
   *
   * @returns Success
   *
   * @throws {@link PartnerAccounts.DisassociateAwsAccountFromPartnerAccountError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  disassociateAwsAccountFromPartnerAccount(
    request: PartnerAccounts.DisassociateAwsAccountFromPartnerAccountRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, PartnerAccounts.DisassociateAwsAccountFromPartnerAccountError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.secondary("/partner-accounts/{PartnerAccountId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "PartnerAccountId", value: request.partnerAccountId, schema: s.string() }],
        query: [{ name: "partnerType", value: request.partnerType, schema: partnerTypeSchema }],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: PartnerAccounts.DisassociateAwsAccountFromPartnerAccountError,
      },
      options,
    );
  }

  /**
   * Get Partner Account
   *
   * @remarks
   * Gets information about a partner account. If PartnerAccountId and PartnerType are null, returns
   * all partner accounts.
   *
   * @returns Success
   *
   * @throws {@link PartnerAccounts.GetPartnerAccountError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getPartnerAccount(
    request: PartnerAccounts.GetPartnerAccountRequest,
    options?: RequestOptions,
  ): ApiPromise<GetPartnerAccountResponse, PartnerAccounts.GetPartnerAccountError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.secondary("/partner-accounts/{PartnerAccountId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "PartnerAccountId", value: request.partnerAccountId, schema: s.string() }],
        query: [{ name: "partnerType", value: request.partnerType, schema: partnerTypeSchema }],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getPartnerAccountResponseSchema },
        errorFactory: PartnerAccounts.GetPartnerAccountError,
      },
      options,
    );
  }

  /**
   * List Partner Accounts
   *
   * @remarks
   * Lists the partner accounts associated with your AWS account.
   *
   * @returns Success
   *
   * @throws {@link PartnerAccounts.ListPartnerAccountsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listPartnerAccounts(
    request: PartnerAccounts.ListPartnerAccountsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListPartnerAccountsResponse, PartnerAccounts.ListPartnerAccountsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.secondary("/partner-accounts"),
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
        success: { kind: "json", schema: listPartnerAccountsResponseSchema },
        errorFactory: PartnerAccounts.ListPartnerAccountsError,
      },
      options,
    );
  }

  /**
   * Update Partner Account
   *
   * @remarks
   * Updates properties of a partner account.
   *
   * @returns Success
   *
   * @throws {@link PartnerAccounts.UpdatePartnerAccountError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updatePartnerAccount(
    request: PartnerAccounts.UpdatePartnerAccountRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, PartnerAccounts.UpdatePartnerAccountError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.secondary("/partner-accounts/{PartnerAccountId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "PartnerAccountId", value: request.partnerAccountId, schema: s.string() }],
        query: [{ name: "partnerType", value: request.partnerType, schema: partnerTypeSchema }],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => partnerAccountsRequestUpdatePartnerAccountSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: PartnerAccounts.UpdatePartnerAccountError,
      },
      options,
    );
  }
}

export namespace PartnerAccounts {
  export type AssociateAwsAccountWithPartnerAccountRequest = {
    body?: PartnerAccountsRequest;
  };

  export class AssociateAwsAccountWithPartnerAccountError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"apiIotwirelessConflictException", ApiIotwirelessConflictException>
      | Declared<"apiIotwirelessInternalServerException", ApiIotwirelessInternalServerException>
      | Declared<"apiIotwirelessResourceNotFoundException", ApiIotwirelessResourceNotFoundException>
      | Declared<"apiIotwirelessThrottlingException", ApiIotwirelessThrottlingException>
      | Declared<"apiIotwirelessValidationException", ApiIotwirelessValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<AssociateAwsAccountWithPartnerAccountError> = [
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

  export type DisassociateAwsAccountFromPartnerAccountRequest = {
    /** The partner account ID to disassociate from the AWS account. */
    partnerAccountId: string;
    /** The partner type. */
    partnerType: PartnerType;
  };

  export class DisassociateAwsAccountFromPartnerAccountError extends ApiError {
    declare readonly payload:
      | Declared<"apiIotwirelessInternalServerException", ApiIotwirelessInternalServerException>
      | Declared<"apiIotwirelessResourceNotFoundException", ApiIotwirelessResourceNotFoundException>
      | Declared<"apiIotwirelessThrottlingException", ApiIotwirelessThrottlingException>
      | Declared<"apiIotwirelessValidationException", ApiIotwirelessValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DisassociateAwsAccountFromPartnerAccountError> = [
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

  export type GetPartnerAccountRequest = {
    /** The partner account ID to disassociate from the AWS account. */
    partnerAccountId: string;
    /** The partner type. */
    partnerType: PartnerType;
  };

  export class GetPartnerAccountError extends ApiError {
    declare readonly payload:
      | Declared<"apiIotwirelessInternalServerException", ApiIotwirelessInternalServerException>
      | Declared<"apiIotwirelessResourceNotFoundException", ApiIotwirelessResourceNotFoundException>
      | Declared<"apiIotwirelessThrottlingException", ApiIotwirelessThrottlingException>
      | Declared<"apiIotwirelessValidationException", ApiIotwirelessValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetPartnerAccountError> = [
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

  export type ListPartnerAccountsRequest = {
    /**
     * To retrieve the next set of results, the nextToken value from a previous response; otherwise
     * null to receive the first set of results.
     */
    nextToken?: string;
    /** The maximum number of results to return in this operation. */
    maxResults?: number;
  };

  export class ListPartnerAccountsError extends ApiError {
    declare readonly payload:
      | Declared<"apiIotwirelessInternalServerException", ApiIotwirelessInternalServerException>
      | Declared<"apiIotwirelessResourceNotFoundException", ApiIotwirelessResourceNotFoundException>
      | Declared<"apiIotwirelessThrottlingException", ApiIotwirelessThrottlingException>
      | Declared<"apiIotwirelessValidationException", ApiIotwirelessValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListPartnerAccountsError> = [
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

  export type UpdatePartnerAccountRequest = {
    /** The ID of the partner account to update. */
    partnerAccountId: string;
    /** The partner type. */
    partnerType: PartnerType;
    body?: PartnerAccountsRequestUpdatePartnerAccount;
  };

  export class UpdatePartnerAccountError extends ApiError {
    declare readonly payload:
      | Declared<"apiIotwirelessInternalServerException", ApiIotwirelessInternalServerException>
      | Declared<"apiIotwirelessResourceNotFoundException", ApiIotwirelessResourceNotFoundException>
      | Declared<"apiIotwirelessThrottlingException", ApiIotwirelessThrottlingException>
      | Declared<"apiIotwirelessValidationException", ApiIotwirelessValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdatePartnerAccountError> = [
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
