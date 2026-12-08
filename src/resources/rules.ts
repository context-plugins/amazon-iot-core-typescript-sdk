import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  conflictingResourceUpdateExceptionSchema,
  type ConflictingResourceUpdateException,
} from "../models/conflicting-resource-update-exception.js";
import { getTopicRuleResponseSchema, type GetTopicRuleResponse } from "../models/get-topic-rule-response.js";
import { internalExceptionSchema, type InternalException } from "../models/internal-exception.js";
import {
  invalidRequestExceptionSchema,
  type InvalidRequestException,
} from "../models/invalid-request-exception.js";
import {
  listTopicRulesResponseSchema,
  type ListTopicRulesResponse,
} from "../models/list-topic-rules-response.js";
import {
  serviceUnavailableExceptionSchema,
  type ServiceUnavailableException,
} from "../models/service-unavailable-exception.js";
import { topicRulePayloadSchema, type TopicRulePayload } from "../models/topic-rule-payload.js";
import { unauthorizedExceptionSchema, type UnauthorizedException } from "../models/unauthorized-exception.js";
import type { Servers } from "../servers.js";

export class Rules {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Topic Rule
   *
   * @remarks
   * Creates a rule. Creating rules is an administrator-level action. Any user who has permission to
   * create rules will be able to access data processed by the rule. Requires permission to access
   * the CreateTopicRule action.
   *
   * @returns Success
   *
   * @throws {@link Rules.CreateTopicRuleError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createTopicRule(
    request: Rules.CreateTopicRuleRequest,
    options?: RequestOptions,
  ): ApiPromise<string, Rules.CreateTopicRuleError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/rules/{ruleName}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "ruleName", value: request.ruleName, schema: s.string() }],
        query: [],
        headers: [
          { name: "x-amz-tagging", value: request.xAmzTagging, schema: s.optional(s.string()) },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "json", value: request.body, schema: s.optional(s.lazy(() => topicRulePayloadSchema)) },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: Rules.CreateTopicRuleError,
      },
      options,
    );
  }

  /**
   * Delete Topic Rule
   *
   * @remarks
   * Deletes the rule. Requires permission to access the DeleteTopicRule action.
   *
   * @returns Success
   *
   * @throws {@link Rules.DeleteTopicRuleError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteTopicRule(
    request: Rules.DeleteTopicRuleRequest,
    options?: RequestOptions,
  ): ApiPromise<string, Rules.DeleteTopicRuleError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/rules/{ruleName}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "ruleName", value: request.ruleName, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: Rules.DeleteTopicRuleError,
      },
      options,
    );
  }

  /**
   * Disable Topic Rule
   *
   * @remarks
   * Disables the rule. Requires permission to access the DisableTopicRule action.
   *
   * @returns Success
   *
   * @throws {@link Rules.DisableTopicRuleError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  disableTopicRule(
    request: Rules.DisableTopicRuleRequest,
    options?: RequestOptions,
  ): ApiPromise<string, Rules.DisableTopicRuleError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/rules/{ruleName}/disable"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "ruleName", value: request.ruleName, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: Rules.DisableTopicRuleError,
      },
      options,
    );
  }

  /**
   * Enable Topic Rule
   *
   * @remarks
   * Enables the rule. Requires permission to access the EnableTopicRule action.
   *
   * @returns Success
   *
   * @throws {@link Rules.EnableTopicRuleError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  enableTopicRule(
    request: Rules.EnableTopicRuleRequest,
    options?: RequestOptions,
  ): ApiPromise<string, Rules.EnableTopicRuleError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/rules/{ruleName}/enable"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "ruleName", value: request.ruleName, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: Rules.EnableTopicRuleError,
      },
      options,
    );
  }

  /**
   * Get Topic Rule
   *
   * @remarks
   * Gets information about the rule. Requires permission to access the GetTopicRule action.
   *
   * @returns Success
   *
   * @throws {@link Rules.GetTopicRuleError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getTopicRule(
    request: Rules.GetTopicRuleRequest,
    options?: RequestOptions,
  ): ApiPromise<GetTopicRuleResponse, Rules.GetTopicRuleError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/rules/{ruleName}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "ruleName", value: request.ruleName, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getTopicRuleResponseSchema },
        errorFactory: Rules.GetTopicRuleError,
      },
      options,
    );
  }

  /**
   * List Topic Rules
   *
   * @remarks
   * Lists the rules for the specific topic. Requires permission to access the ListTopicRules
   * action.
   *
   * @returns Success
   *
   * @throws {@link Rules.ListTopicRulesError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listTopicRules(
    request: Rules.ListTopicRulesRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListTopicRulesResponse, Rules.ListTopicRulesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/rules"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "topic", value: request.topic, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "ruleDisabled", value: request.ruleDisabled, schema: s.optional(s.boolean()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listTopicRulesResponseSchema },
        errorFactory: Rules.ListTopicRulesError,
      },
      options,
    );
  }

  /**
   * Replace Topic Rule
   *
   * @remarks
   * Replaces the rule. You must specify all parameters for the new rule. Creating rules is an
   * administrator-level action. Any user who has permission to create rules will be able to access
   * data processed by the rule. Requires permission to access the ReplaceTopicRule action.
   *
   * @returns Success
   *
   * @throws {@link Rules.ReplaceTopicRuleError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  replaceTopicRule(
    request: Rules.ReplaceTopicRuleRequest,
    options?: RequestOptions,
  ): ApiPromise<string, Rules.ReplaceTopicRuleError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default("/rules/{ruleName}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "ruleName", value: request.ruleName, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: s.optional(s.lazy(() => topicRulePayloadSchema)) },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: Rules.ReplaceTopicRuleError,
      },
      options,
    );
  }
}

export namespace Rules {
  export type CreateTopicRuleRequest = {
    /** The name of the rule. */
    ruleName: string;
    /**
     * Metadata which can be used to manage the topic rule. For URI Request parameters use format:
     * ...key1=value1&key2=value2... For the CLI command-line parameter use format: --tags
     * "key1=value1&key2=value2..." For the cli-input-json file use format: "tags":
     * "key1=value1&key2=value2..."
     */
    xAmzTagging?: string;
    body?: TopicRulePayload;
  };

  export class CreateTopicRuleError extends ApiError {
    declare readonly payload:
      | Declared<"conflictingResourceUpdateException", ConflictingResourceUpdateException>
      | Declared<"internalException", InternalException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateTopicRuleError> = [
      {
        on: 409,
        kind: "conflictingResourceUpdateException",
        decode: { kind: "json", schema: conflictingResourceUpdateExceptionSchema },
      },
      { on: 500, kind: "internalException", decode: { kind: "json", schema: internalExceptionSchema } },
      {
        on: 400,
        kind: "invalidRequestException",
        decode: { kind: "json", schema: invalidRequestExceptionSchema },
      },
      {
        on: 503,
        kind: "serviceUnavailableException",
        decode: { kind: "json", schema: serviceUnavailableExceptionSchema },
      },
      {
        on: 401,
        kind: "unauthorizedException",
        decode: { kind: "json", schema: unauthorizedExceptionSchema },
      },
    ];
  }

  export type DeleteTopicRuleRequest = {
    /** The name of the rule. */
    ruleName: string;
  };

  export class DeleteTopicRuleError extends ApiError {
    declare readonly payload:
      | Declared<"conflictingResourceUpdateException", ConflictingResourceUpdateException>
      | Declared<"internalException", InternalException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteTopicRuleError> = [
      {
        on: 409,
        kind: "conflictingResourceUpdateException",
        decode: { kind: "json", schema: conflictingResourceUpdateExceptionSchema },
      },
      { on: 500, kind: "internalException", decode: { kind: "json", schema: internalExceptionSchema } },
      {
        on: 400,
        kind: "invalidRequestException",
        decode: { kind: "json", schema: invalidRequestExceptionSchema },
      },
      {
        on: 503,
        kind: "serviceUnavailableException",
        decode: { kind: "json", schema: serviceUnavailableExceptionSchema },
      },
      {
        on: 401,
        kind: "unauthorizedException",
        decode: { kind: "json", schema: unauthorizedExceptionSchema },
      },
    ];
  }

  export type DisableTopicRuleRequest = {
    /** The name of the rule to disable. */
    ruleName: string;
  };

  export class DisableTopicRuleError extends ApiError {
    declare readonly payload:
      | Declared<"conflictingResourceUpdateException", ConflictingResourceUpdateException>
      | Declared<"internalException", InternalException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DisableTopicRuleError> = [
      {
        on: 409,
        kind: "conflictingResourceUpdateException",
        decode: { kind: "json", schema: conflictingResourceUpdateExceptionSchema },
      },
      { on: 500, kind: "internalException", decode: { kind: "json", schema: internalExceptionSchema } },
      {
        on: 400,
        kind: "invalidRequestException",
        decode: { kind: "json", schema: invalidRequestExceptionSchema },
      },
      {
        on: 503,
        kind: "serviceUnavailableException",
        decode: { kind: "json", schema: serviceUnavailableExceptionSchema },
      },
      {
        on: 401,
        kind: "unauthorizedException",
        decode: { kind: "json", schema: unauthorizedExceptionSchema },
      },
    ];
  }

  export type EnableTopicRuleRequest = {
    /** The name of the topic rule to enable. */
    ruleName: string;
  };

  export class EnableTopicRuleError extends ApiError {
    declare readonly payload:
      | Declared<"conflictingResourceUpdateException", ConflictingResourceUpdateException>
      | Declared<"internalException", InternalException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<EnableTopicRuleError> = [
      {
        on: 409,
        kind: "conflictingResourceUpdateException",
        decode: { kind: "json", schema: conflictingResourceUpdateExceptionSchema },
      },
      { on: 500, kind: "internalException", decode: { kind: "json", schema: internalExceptionSchema } },
      {
        on: 400,
        kind: "invalidRequestException",
        decode: { kind: "json", schema: invalidRequestExceptionSchema },
      },
      {
        on: 503,
        kind: "serviceUnavailableException",
        decode: { kind: "json", schema: serviceUnavailableExceptionSchema },
      },
      {
        on: 401,
        kind: "unauthorizedException",
        decode: { kind: "json", schema: unauthorizedExceptionSchema },
      },
    ];
  }

  export type GetTopicRuleRequest = {
    /** The name of the rule. */
    ruleName: string;
  };

  export class GetTopicRuleError extends ApiError {
    declare readonly payload:
      | Declared<"internalException", InternalException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetTopicRuleError> = [
      { on: 500, kind: "internalException", decode: { kind: "json", schema: internalExceptionSchema } },
      {
        on: 400,
        kind: "invalidRequestException",
        decode: { kind: "json", schema: invalidRequestExceptionSchema },
      },
      {
        on: 503,
        kind: "serviceUnavailableException",
        decode: { kind: "json", schema: serviceUnavailableExceptionSchema },
      },
      {
        on: 401,
        kind: "unauthorizedException",
        decode: { kind: "json", schema: unauthorizedExceptionSchema },
      },
    ];
  }

  export type ListTopicRulesRequest = {
    /** The topic. */
    topic?: string;
    /** The maximum number of results to return. */
    maxResults?: number;
    /**
     * To retrieve the next set of results, the nextToken value from a previous response; otherwise
     * null to receive the first set of results.
     */
    nextToken?: string;
    /** Specifies whether the rule is disabled. */
    ruleDisabled?: boolean;
  };

  export class ListTopicRulesError extends ApiError {
    declare readonly payload:
      | Declared<"internalException", InternalException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListTopicRulesError> = [
      { on: 500, kind: "internalException", decode: { kind: "json", schema: internalExceptionSchema } },
      {
        on: 400,
        kind: "invalidRequestException",
        decode: { kind: "json", schema: invalidRequestExceptionSchema },
      },
      {
        on: 503,
        kind: "serviceUnavailableException",
        decode: { kind: "json", schema: serviceUnavailableExceptionSchema },
      },
      {
        on: 401,
        kind: "unauthorizedException",
        decode: { kind: "json", schema: unauthorizedExceptionSchema },
      },
    ];
  }

  export type ReplaceTopicRuleRequest = {
    /** The name of the rule. */
    ruleName: string;
    body?: TopicRulePayload;
  };

  export class ReplaceTopicRuleError extends ApiError {
    declare readonly payload:
      | Declared<"conflictingResourceUpdateException", ConflictingResourceUpdateException>
      | Declared<"internalException", InternalException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ReplaceTopicRuleError> = [
      {
        on: 409,
        kind: "conflictingResourceUpdateException",
        decode: { kind: "json", schema: conflictingResourceUpdateExceptionSchema },
      },
      { on: 500, kind: "internalException", decode: { kind: "json", schema: internalExceptionSchema } },
      {
        on: 400,
        kind: "invalidRequestException",
        decode: { kind: "json", schema: invalidRequestExceptionSchema },
      },
      {
        on: 503,
        kind: "serviceUnavailableException",
        decode: { kind: "json", schema: serviceUnavailableExceptionSchema },
      },
      {
        on: 401,
        kind: "unauthorizedException",
        decode: { kind: "json", schema: unauthorizedExceptionSchema },
      },
    ];
  }
}
