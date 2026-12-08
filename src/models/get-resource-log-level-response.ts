import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  logLevelAwsIoTLogLevelsApiSchema,
  type LogLevelAwsIoTLogLevelsApi,
} from "./log-level-aws-io-tlog-levels-api.js";

export type GetResourceLogLevelResponse = {
  logLevel?: LogLevelAwsIoTLogLevelsApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getResourceLogLevelResponseSchema: Schema<GetResourceLogLevelResponse> =
  s.object<GetResourceLogLevelResponse>(
    {
      logLevel: s.optional(s.lazy(() => logLevelAwsIoTLogLevelsApiSchema)),
      _keysMap: {
        logLevel: "LogLevel",
      },
    },
    { additionalProperties: s.json() },
  );
