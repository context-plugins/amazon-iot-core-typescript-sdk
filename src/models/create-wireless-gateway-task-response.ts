import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { statusAwsIoTTasksApiSchema, type StatusAwsIoTTasksApi } from "./status-aws-io-ttasks-api.js";

export type CreateWirelessGatewayTaskResponse = {
  /** The ID of the WirelessGatewayTaskDefinition. */
  wirelessGatewayTaskDefinitionId?: string;
  /** The status of the request. */
  status?: StatusAwsIoTTasksApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createWirelessGatewayTaskResponseSchema: Schema<CreateWirelessGatewayTaskResponse> =
  s.object<CreateWirelessGatewayTaskResponse>(
    {
      wirelessGatewayTaskDefinitionId: s.optional(s.string()),
      status: s.optional(s.lazy(() => statusAwsIoTTasksApiSchema)),
      _keysMap: {
        wirelessGatewayTaskDefinitionId: "WirelessGatewayTaskDefinitionId",
        status: "Status",
      },
    },
    { additionalProperties: s.json() },
  );
