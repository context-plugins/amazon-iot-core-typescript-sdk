import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  logLevelAwsIoTLogLevelsApiSchema,
  type LogLevelAwsIoTLogLevelsApi,
} from "./log-level-aws-io-tlog-levels-api.js";
import { multicastFrameInfoSchema, type MulticastFrameInfo } from "./multicast-frame-info.js";
import { wirelessDeviceFrameInfoSchema, type WirelessDeviceFrameInfo } from "./wireless-device-frame-info.js";

export type TraceContent = {
  wirelessDeviceFrameInfo?: WirelessDeviceFrameInfo;
  logLevel?: LogLevelAwsIoTLogLevelsApi;
  multicastFrameInfo?: MulticastFrameInfo;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const traceContentSchema: Schema<TraceContent> = s.object<TraceContent>(
  {
    wirelessDeviceFrameInfo: s.optional(s.lazy(() => wirelessDeviceFrameInfoSchema)),
    logLevel: s.optional(s.lazy(() => logLevelAwsIoTLogLevelsApiSchema)),
    multicastFrameInfo: s.optional(s.lazy(() => multicastFrameInfoSchema)),
    _keysMap: {
      wirelessDeviceFrameInfo: "WirelessDeviceFrameInfo",
      logLevel: "LogLevel",
      multicastFrameInfo: "MulticastFrameInfo",
    },
  },
  { additionalProperties: s.json() },
);
