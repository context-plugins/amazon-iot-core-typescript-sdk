import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The logging level. */
export const LogLevelAwsIoTLoggingOptionsApi = {
  Debug: "DEBUG",
  Info: "INFO",
  Error: "ERROR",
  Warn: "WARN",
  Disabled: "DISABLED",
} as const;
export type LogLevelAwsIoTLoggingOptionsApi =
  | (typeof LogLevelAwsIoTLoggingOptionsApi)[keyof typeof LogLevelAwsIoTLoggingOptionsApi]
  | (string & {});

export const logLevelAwsIoTLoggingOptionsApiSchema: EnumSchema<LogLevelAwsIoTLoggingOptionsApi> =
  s.enumOf<LogLevelAwsIoTLoggingOptionsApi>(LogLevelAwsIoTLoggingOptionsApi);
