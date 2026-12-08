import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { statusAwsIoTTasksApiSchema, type StatusAwsIoTTasksApi } from "./status-aws-io-ttasks-api.js";

export type GetWirelessGatewayTaskResponse = {
  /** The ID of the wireless gateway. */
  wirelessGatewayId?: string;
  /** The ID of the WirelessGatewayTask. */
  wirelessGatewayTaskDefinitionId?: string;
  /**
   * The date and time when the most recent uplink was received. This value is only valid for 3
   * months.
   */
  lastUplinkReceivedAt?: string;
  /** The date and time when the task was created. */
  taskCreatedAt?: string;
  /** The status of the request. */
  status?: StatusAwsIoTTasksApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getWirelessGatewayTaskResponseSchema: Schema<GetWirelessGatewayTaskResponse> =
  s.object<GetWirelessGatewayTaskResponse>(
    {
      wirelessGatewayId: s.optional(s.string()),
      wirelessGatewayTaskDefinitionId: s.optional(s.string()),
      lastUplinkReceivedAt: s.optional(s.string()),
      taskCreatedAt: s.optional(s.string()),
      status: s.optional(s.lazy(() => statusAwsIoTTasksApiSchema)),
      _keysMap: {
        wirelessGatewayId: "WirelessGatewayId",
        wirelessGatewayTaskDefinitionId: "WirelessGatewayTaskDefinitionId",
        lastUplinkReceivedAt: "LastUplinkReceivedAt",
        taskCreatedAt: "TaskCreatedAt",
        status: "Status",
      },
    },
    { additionalProperties: s.json() },
  );
