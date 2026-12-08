import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  logLevelAwsIoTLogLevelsApiSchema,
  type LogLevelAwsIoTLogLevelsApi,
} from "./log-level-aws-io-tlog-levels-api.js";
import { typeAwsIoTLogLevelsApiSchema, type TypeAwsIoTLogLevelsApi } from "./type-aws-io-tlog-levels-api.js";
import {
  wirelessDeviceEventLogOptionSchema,
  type WirelessDeviceEventLogOption,
} from "./wireless-device-event-log-option.js";

export type WirelessDeviceLogOption = {
  /** The wireless device type. */
  type: TypeAwsIoTLogLevelsApi;
  logLevel: LogLevelAwsIoTLogLevelsApi;
  events?: WirelessDeviceEventLogOption[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const wirelessDeviceLogOptionSchema: Schema<WirelessDeviceLogOption> =
  s.object<WirelessDeviceLogOption>(
    {
      type: typeAwsIoTLogLevelsApiSchema,
      logLevel: logLevelAwsIoTLogLevelsApiSchema,
      events: s.optional(s.array(s.lazy(() => wirelessDeviceEventLogOptionSchema))),
      _keysMap: {
        type: "Type",
        logLevel: "LogLevel",
        events: "Events",
      },
    },
    { additionalProperties: s.json() },
  );
