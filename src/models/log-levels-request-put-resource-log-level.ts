import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  logLevelAwsIoTLogLevelsApiSchema,
  type LogLevelAwsIoTLogLevelsApi,
} from "./log-level-aws-io-tlog-levels-api.js";

export type LogLevelsRequestPutResourceLogLevel = {
  logLevel: LogLevelAwsIoTLogLevelsApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const logLevelsRequestPutResourceLogLevelSchema: Schema<LogLevelsRequestPutResourceLogLevel> =
  s.object<LogLevelsRequestPutResourceLogLevel>(
    {
      logLevel: logLevelAwsIoTLogLevelsApiSchema,
      _keysMap: {
        logLevel: "LogLevel",
      },
    },
    { additionalProperties: s.json() },
  );
