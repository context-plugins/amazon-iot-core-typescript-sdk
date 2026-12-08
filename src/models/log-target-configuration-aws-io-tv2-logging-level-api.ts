import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  logLevelAwsIoTLoggingOptionsApiSchema,
  type LogLevelAwsIoTLoggingOptionsApi,
} from "./log-level-aws-io-tlogging-options-api.js";
import { logTargetSchema, type LogTarget } from "./log-target.js";

export type LogTargetConfigurationAwsIoTV2LoggingLevelApi = {
  logTarget?: LogTarget;
  /** The logging level. */
  logLevel?: LogLevelAwsIoTLoggingOptionsApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const logTargetConfigurationAwsIoTv2LoggingLevelApiSchema: Schema<LogTargetConfigurationAwsIoTV2LoggingLevelApi> =
  s.object<LogTargetConfigurationAwsIoTV2LoggingLevelApi>(
    {
      logTarget: s.optional(s.lazy(() => logTargetSchema)),
      logLevel: s.optional(s.lazy(() => logLevelAwsIoTLoggingOptionsApiSchema)),
    },
    { additionalProperties: s.json() },
  );
