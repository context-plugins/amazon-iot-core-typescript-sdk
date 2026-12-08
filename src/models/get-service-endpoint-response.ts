import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  serviceTypeAwsIoTOperationsApiSchema,
  type ServiceTypeAwsIoTOperationsApi,
} from "./service-type-aws-io-toperations-api.js";

export type GetServiceEndpointResponse = {
  /** The endpoint's service type. */
  serviceType?: ServiceTypeAwsIoTOperationsApi;
  /** The service endpoint value. */
  serviceEndpoint?: string;
  /** The Root CA of the server trust certificate. */
  serverTrust?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getServiceEndpointResponseSchema: Schema<GetServiceEndpointResponse> =
  s.object<GetServiceEndpointResponse>(
    {
      serviceType: s.optional(s.lazy(() => serviceTypeAwsIoTOperationsApiSchema)),
      serviceEndpoint: s.optional(s.string()),
      serverTrust: s.optional(s.string()),
      _keysMap: {
        serviceType: "ServiceType",
        serviceEndpoint: "ServiceEndpoint",
        serverTrust: "ServerTrust",
      },
    },
    { additionalProperties: s.json() },
  );
