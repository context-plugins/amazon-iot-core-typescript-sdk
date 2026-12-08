import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type WirelessGatewaysTasksRequest = {
  /** The ID of the WirelessGatewayTaskDefinition. */
  wirelessGatewayTaskDefinitionId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const wirelessGatewaysTasksRequestSchema: Schema<WirelessGatewaysTasksRequest> =
  s.object<WirelessGatewaysTasksRequest>(
    {
      wirelessGatewayTaskDefinitionId: s.string(),
      _keysMap: {
        wirelessGatewayTaskDefinitionId: "WirelessGatewayTaskDefinitionId",
      },
    },
    { additionalProperties: s.json() },
  );
