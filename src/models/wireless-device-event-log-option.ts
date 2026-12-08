import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  eventWirelessDeviceEventLogOptionSchema,
  type EventWirelessDeviceEventLogOption,
} from "./event-wireless-device-event-log-option.js";
import {
  logLevelAwsIoTLogLevelsApiSchema,
  type LogLevelAwsIoTLogLevelsApi,
} from "./log-level-aws-io-tlog-levels-api.js";

export type WirelessDeviceEventLogOption = {
  event: EventWirelessDeviceEventLogOption;
  logLevel: LogLevelAwsIoTLogLevelsApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const wirelessDeviceEventLogOptionSchema: Schema<WirelessDeviceEventLogOption> =
  s.object<WirelessDeviceEventLogOption>(
    {
      event: eventWirelessDeviceEventLogOptionSchema,
      logLevel: logLevelAwsIoTLogLevelsApiSchema,
      _keysMap: {
        event: "Event",
        logLevel: "LogLevel",
      },
    },
    { additionalProperties: s.json() },
  );
