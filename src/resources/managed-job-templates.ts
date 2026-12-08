import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import * as s from "../core/validation/index.js";
import {
  describeManagedJobTemplateResponseSchema,
  type DescribeManagedJobTemplateResponse,
} from "../models/describe-managed-job-template-response.js";
import {
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
import {
  invalidRequestExceptionSchema,
  type InvalidRequestException,
} from "../models/invalid-request-exception.js";
import {
  listManagedJobTemplatesResponseSchema,
  type ListManagedJobTemplatesResponse,
} from "../models/list-managed-job-templates-response.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import type { Servers } from "../servers.js";

export class ManagedJobTemplates {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Describe Managed Job Template
   *
   * @remarks
   * View details of a managed job template.
   *
   * @returns Success
   *
   * @throws {@link ManagedJobTemplates.DescribeManagedJobTemplateError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeManagedJobTemplate(
    request: ManagedJobTemplates.DescribeManagedJobTemplateRequest,
    options?: RequestOptions,
  ): ApiPromise<DescribeManagedJobTemplateResponse, ManagedJobTemplates.DescribeManagedJobTemplateError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/managed-job-templates/{templateName}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "templateName", value: request.templateName, schema: s.string() }],
        query: [{ name: "templateVersion", value: request.templateVersion, schema: s.optional(s.string()) }],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: describeManagedJobTemplateResponseSchema },
        errorFactory: ManagedJobTemplates.DescribeManagedJobTemplateError,
      },
      options,
    );
  }

  /**
   * List Managed Job Templates
   *
   * @remarks
   * Returns a list of managed job templates.
   *
   * @returns Success
   *
   * @throws {@link ManagedJobTemplates.ListManagedJobTemplatesError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listManagedJobTemplates(
    request: ManagedJobTemplates.ListManagedJobTemplatesRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListManagedJobTemplatesResponse, ManagedJobTemplates.ListManagedJobTemplatesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/managed-job-templates"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "templateName", value: request.templateName, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listManagedJobTemplatesResponseSchema },
        errorFactory: ManagedJobTemplates.ListManagedJobTemplatesError,
      },
      options,
    );
  }
}

export namespace ManagedJobTemplates {
  export type DescribeManagedJobTemplateRequest = {
    /** The unique name of a managed job template, which is required. */
    templateName: string;
    /**
     * An optional parameter to specify version of a managed template. If not specified, the
     * pre-defined default version is returned.
     */
    templateVersion?: string;
  };

  export class DescribeManagedJobTemplateError extends ApiError {
    declare readonly payload:
      | Declared<"internalServerException", InternalServerException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeManagedJobTemplateError> = [
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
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

  export type ListManagedJobTemplatesRequest = {
    /**
     * An optional parameter for template name. If specified, only the versions of the managed job
     * templates that have the specified template name will be returned.
     */
    templateName?: string;
    /** Maximum number of entries that can be returned. */
    maxResults?: number;
    /** The token to retrieve the next set of results. */
    nextToken?: string;
  };

  export class ListManagedJobTemplatesError extends ApiError {
    declare readonly payload:
      | Declared<"internalServerException", InternalServerException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListManagedJobTemplatesError> = [
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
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
