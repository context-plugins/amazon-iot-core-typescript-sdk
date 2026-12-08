import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { eventSchema, type Event } from "./event.js";
import {
  logLevelAwsIoTLogLevelsApiSchema,
  type LogLevelAwsIoTLogLevelsApi,
} from "./log-level-aws-io-tlog-levels-api.js";

export type WirelessGatewayEventLogOption = {
  event: Event;
  logLevel: LogLevelAwsIoTLogLevelsApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const wirelessGatewayEventLogOptionSchema: Schema<WirelessGatewayEventLogOption> =
  s.object<WirelessGatewayEventLogOption>(
    {
      event: eventSchema,
      logLevel: logLevelAwsIoTLogLevelsApiSchema,
      _keysMap: {
        event: "Event",
        logLevel: "LogLevel",
      },
    },
    { additionalProperties: s.json() },
  );
