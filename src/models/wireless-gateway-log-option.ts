import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  logLevelAwsIoTLogLevelsApiSchema,
  type LogLevelAwsIoTLogLevelsApi,
} from "./log-level-aws-io-tlog-levels-api.js";
import {
  wirelessGatewayEventLogOptionSchema,
  type WirelessGatewayEventLogOption,
} from "./wireless-gateway-event-log-option.js";

export type WirelessGatewayLogOption = {
  /** @default "LoRaWAN" */
  type?: "LoRaWAN";
  logLevel: LogLevelAwsIoTLogLevelsApi;
  events?: WirelessGatewayEventLogOption[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const wirelessGatewayLogOptionSchema: Schema<WirelessGatewayLogOption> =
  s.object<WirelessGatewayLogOption>(
    {
      type: s.defaulted(s.literal("LoRaWAN"), "LoRaWAN"),
      logLevel: logLevelAwsIoTLogLevelsApiSchema,
      events: s.optional(s.array(s.lazy(() => wirelessGatewayEventLogOptionSchema))),
      _keysMap: {
        type: "Type",
        logLevel: "LogLevel",
        events: "Events",
      },
    },
    { additionalProperties: s.json() },
  );
