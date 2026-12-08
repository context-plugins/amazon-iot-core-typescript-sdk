import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import * as s from "../core/validation/index.js";
import {
  describeEndpointResponseSchema,
  type DescribeEndpointResponse,
} from "../models/describe-endpoint-response.js";
import {
  internalFailureExceptionSchema,
  type InternalFailureException,
} from "../models/internal-failure-exception.js";
import {
  invalidRequestExceptionSchema,
  type InvalidRequestException,
} from "../models/invalid-request-exception.js";
import { unauthorizedExceptionSchema, type UnauthorizedException } from "../models/unauthorized-exception.js";
import type { Servers } from "../servers.js";

export class Endpoint {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Describe Endpoint
   *
   * @remarks
   * Returns or creates a unique endpoint specific to the Amazon Web Services account making the
   * call. The first time DescribeEndpoint is called, an endpoint is created. All subsequent calls
   * to DescribeEndpoint return the same endpoint. Requires permission to access the
   * DescribeEndpoint action.
   *
   * @returns Success
   *
   * @throws {@link Endpoint.DescribeEndpointError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotCoreError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeEndpoint(
    request: Endpoint.DescribeEndpointRequest = {},
    options?: RequestOptions,
  ): ApiPromise<DescribeEndpointResponse, Endpoint.DescribeEndpointError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/endpoint"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [{ name: "endpointType", value: request.endpointType, schema: s.optional(s.string()) }],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: describeEndpointResponseSchema },
        errorFactory: Endpoint.DescribeEndpointError,
      },
      options,
    );
  }
}

export namespace Endpoint {
  export type DescribeEndpointRequest = {
    /**
     * The endpoint type. Valid endpoint types include: iot:Data - Returns a VeriSign signed data
     * endpoint. iot:Data-ATS - Returns an ATS signed data endpoint. iot:CredentialProvider -
     * Returns an IoT credentials provider API endpoint. iot:Jobs - Returns an IoT device management
     * Jobs API endpoint. We strongly recommend that customers use the newer iot:Data-ATS endpoint
     * type to avoid issues related to the widespread distrust of Symantec certificate authorities.
     * ATS Signed Certificates are more secure and are trusted by most popular browsers.
     */
    endpointType?: string;
  };

  export class DescribeEndpointError extends ApiError {
    declare readonly payload:
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeEndpointError> = [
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
        on: 401,
        kind: "unauthorizedException",
        decode: { kind: "json", schema: unauthorizedExceptionSchema },
      },
    ];
  }
}
