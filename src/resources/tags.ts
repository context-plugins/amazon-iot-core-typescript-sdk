import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  apiIotdeviceadvisorInternalServerExceptionSchema,
  type ApiIotdeviceadvisorInternalServerException,
} from "../models/api-iotdeviceadvisor-internal-server-exception.js";
import {
  apiIotdeviceadvisorListTagsForResourceResponseSchema,
  type ApiIotdeviceadvisorListTagsForResourceResponse,
} from "../models/api-iotdeviceadvisor-list-tags-for-resource-response.js";
import {
  apiIotdeviceadvisorResourceNotFoundExceptionSchema,
  type ApiIotdeviceadvisorResourceNotFoundException,
} from "../models/api-iotdeviceadvisor-resource-not-found-exception.js";
import {
  apiIotdeviceadvisorValidationExceptionSchema,
  type ApiIotdeviceadvisorValidationException,
} from "../models/api-iotdeviceadvisor-validation-exception.js";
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
  listTagsForResourceResponseSchema,
  type ListTagsForResourceResponse,
} from "../models/list-tags-for-resource-response.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import {
  tagsRequestTagResourceSchema,
  type TagsRequestTagResource,
} from "../models/tags-request-tag-resource.js";
import { tagsRequestSchema, type TagsRequest } from "../models/tags-request.js";
import {
  xAmzTargetAwsIoTTagsApiSchema,
  type XAmzTargetAwsIoTTagsApi,
} from "../models/xamz-target-aws-io-ttags-api.js";
import type { Servers } from "../servers.js";

export class Tags {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * List Tags For Resource
   *
   * @remarks
   * Lists the tags (metadata) you have assigned to the resource. Requires permission to access the
   * ListTagsForResource action.
   *
   * @returns Success
   *
   * @throws {@link Tags.ListTagsForResourceError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listTagsForResource(
    request: Tags.ListTagsForResourceRequestParams,
    options?: RequestOptions,
  ): ApiPromise<ListTagsForResourceResponse, Tags.ListTagsForResourceError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/tags"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "resourceArn", value: request.resourceArn, schema: s.string() },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listTagsForResourceResponseSchema },
        errorFactory: Tags.ListTagsForResourceError,
      },
      options,
    );
  }

  /**
   * List Tags For Resource
   *
   * @remarks
   * Lists the tags attached to an IoT Device Advisor resource. Requires permission to access the
   * ListTagsForResource action.
   *
   * @returns Success
   *
   * @throws {@link Tags.ListTagsForResourceAwsIoTTagsApiError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listTagsForResourceAwsIoTTagsApi(
    request: Tags.ListTagsForResourceAwsIoTTagsApiRequest,
    options?: RequestOptions,
  ): ApiPromise<ApiIotdeviceadvisorListTagsForResourceResponse, Tags.ListTagsForResourceAwsIoTTagsApiError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.quinary("/tags/{resourceArn}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "resourceArn", value: request.resourceArn, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: apiIotdeviceadvisorListTagsForResourceResponseSchema },
        errorFactory: Tags.ListTagsForResourceAwsIoTTagsApiError,
      },
      options,
    );
  }

  /**
   * List Tags For Resource
   *
   * @remarks
   * Lists the tags for the specified resource.
   *
   * @returns Success
   *
   * @throws {@link Tags.ListTagsForResourceAwsIoTTagsApiPostError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listTagsForResourceAwsIoTTagsApiPost(
    request: Tags.ListTagsForResourceAwsIoTTagsApiPostRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Tags.ListTagsForResourceAwsIoTTagsApiPostError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.tertiary("/#ListTagsForResource"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetAwsIoTTagsApiSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Tags.ListTagsForResourceAwsIoTTagsApiPostError,
      },
      options,
    );
  }

  /**
   * Tag Resource
   *
   * @remarks
   * Adds to or modifies the tags of the given resource. Tags are metadata which can be used to
   * manage a resource. Requires permission to access the TagResource action.
   *
   * @returns Success
   *
   * @throws {@link Tags.TagResourceError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  tagResource(
    request: Tags.TagResourceRequest = {},
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Tags.TagResourceError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/tags"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: s.optional(s.lazy(() => tagsRequestSchema)) },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Tags.TagResourceError,
      },
      options,
    );
  }

  /**
   * Tag Resource
   *
   * @remarks
   * Adds to and modifies existing tags of an IoT Device Advisor resource. Requires permission to
   * access the TagResource action.
   *
   * @returns Success
   *
   * @throws {@link Tags.TagResourceAwsIoTTagsApiError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  tagResourceAwsIoTTagsApi(
    request: Tags.TagResourceAwsIoTTagsApiRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Tags.TagResourceAwsIoTTagsApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.quinary("/tags/{resourceArn}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "resourceArn", value: request.resourceArn, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => tagsRequestTagResourceSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Tags.TagResourceAwsIoTTagsApiError,
      },
      options,
    );
  }

  /**
   * Untag Resource
   *
   * @remarks
   * Removes one or more tags from a resource.
   *
   * @returns Success
   *
   * @throws {@link Tags.UntagResourceError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  untagResource(
    request: Tags.UntagResourceRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Tags.UntagResourceError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.secondary("/tags"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "resourceArn", value: request.resourceArn, schema: s.string() },
          { name: "tagKeys", value: request.tagKeys, schema: s.array(s.string()) },
        ],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Tags.UntagResourceError,
      },
      options,
    );
  }

  /**
   * Untag Resource
   *
   * @remarks
   * Removes tags from an IoT Device Advisor resource. Requires permission to access the
   * UntagResource action.
   *
   * @returns Success
   *
   * @throws {@link Tags.UntagResource1Error} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  untagResource1(
    request: Tags.UntagResource1Request,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Tags.UntagResource1Error> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.quinary("/tags/{resourceArn}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "resourceArn", value: request.resourceArn, schema: s.string() }],
        query: [{ name: "tagKeys", value: request.tagKeys, schema: s.array(s.string()) }],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Tags.UntagResource1Error,
      },
      options,
    );
  }
}

export namespace Tags {
  export type ListTagsForResourceRequestParams = {
    /** The ARN of the resource. */
    resourceArn: string;
    /**
     * To retrieve the next set of results, the nextToken value from a previous response; otherwise
     * null to receive the first set of results.
     */
    nextToken?: string;
  };

  export class ListTagsForResourceError extends ApiError {
    declare readonly payload:
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListTagsForResourceError> = [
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

  export type ListTagsForResourceAwsIoTTagsApiRequest = {
    /**
     * The resource ARN of the IoT Device Advisor resource. This can be SuiteDefinition ARN or
     * SuiteRun ARN.
     */
    resourceArn: string;
  };

  export class ListTagsForResourceAwsIoTTagsApiError extends ApiError {
    declare readonly payload:
      | Declared<"apiIotdeviceadvisorInternalServerException", ApiIotdeviceadvisorInternalServerException>
      | Declared<"apiIotdeviceadvisorResourceNotFoundException", ApiIotdeviceadvisorResourceNotFoundException>
      | Declared<"apiIotdeviceadvisorValidationException", ApiIotdeviceadvisorValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListTagsForResourceAwsIoTTagsApiError> = [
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

  export type ListTagsForResourceAwsIoTTagsApiPostRequest = {
    xAmzTarget: XAmzTargetAwsIoTTagsApi;
  };

  export class ListTagsForResourceAwsIoTTagsApiPostError extends ApiError {
    declare readonly payload: Declared<"error404", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ListTagsForResourceAwsIoTTagsApiPostError> = [
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type TagResourceRequest = {
    body?: TagsRequest;
  };

  export class TagResourceError extends ApiError {
    declare readonly payload:
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"limitExceededException", LimitExceededException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Undeclared;

    static readonly errors: ErrorDecoders<TagResourceError> = [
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
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
    ];
  }

  export type TagResourceAwsIoTTagsApiRequest = {
    /**
     * The resource ARN of an IoT Device Advisor resource. This can be SuiteDefinition ARN or
     * SuiteRun ARN.
     */
    resourceArn: string;
    body?: TagsRequestTagResource;
  };

  export class TagResourceAwsIoTTagsApiError extends ApiError {
    declare readonly payload:
      | Declared<"apiIotdeviceadvisorInternalServerException", ApiIotdeviceadvisorInternalServerException>
      | Declared<"apiIotdeviceadvisorResourceNotFoundException", ApiIotdeviceadvisorResourceNotFoundException>
      | Declared<"apiIotdeviceadvisorValidationException", ApiIotdeviceadvisorValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<TagResourceAwsIoTTagsApiError> = [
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

  export type UntagResourceRequest = {
    /** The ARN of the resource to remove tags from. */
    resourceArn: string;
    /** A list of the keys of the tags to remove from the resource. */
    tagKeys: string[];
  };

  export class UntagResourceError extends ApiError {
    declare readonly payload:
      | Declared<"apiIotwirelessConflictException", ApiIotwirelessConflictException>
      | Declared<"apiIotwirelessInternalServerException", ApiIotwirelessInternalServerException>
      | Declared<"apiIotwirelessResourceNotFoundException", ApiIotwirelessResourceNotFoundException>
      | Declared<"apiIotwirelessThrottlingException", ApiIotwirelessThrottlingException>
      | Declared<"apiIotwirelessValidationException", ApiIotwirelessValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UntagResourceError> = [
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

  export type UntagResource1Request = {
    /**
     * The resource ARN of an IoT Device Advisor resource. This can be SuiteDefinition ARN or
     * SuiteRun ARN.
     */
    resourceArn: string;
    /** List of tag keys to remove from the IoT Device Advisor resource. */
    tagKeys: string[];
  };

  export class UntagResource1Error extends ApiError {
    declare readonly payload:
      | Declared<"apiIotdeviceadvisorInternalServerException", ApiIotdeviceadvisorInternalServerException>
      | Declared<"apiIotdeviceadvisorResourceNotFoundException", ApiIotdeviceadvisorResourceNotFoundException>
      | Declared<"apiIotdeviceadvisorValidationException", ApiIotdeviceadvisorValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UntagResource1Error> = [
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
}
