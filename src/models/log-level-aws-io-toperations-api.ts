import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The logging level for the specified event type. Determines the verbosity of log messages
 * generated for this event type.
 */
export const LogLevelAwsIoTOperationsApi = {
  Debug: "DEBUG",
  Info: "INFO",
  Error: "ERROR",
  Warn: "WARN",
  Disabled: "DISABLED",
} as const;
export type LogLevelAwsIoTOperationsApi =
  | (typeof LogLevelAwsIoTOperationsApi)[keyof typeof LogLevelAwsIoTOperationsApi]
  | (string & {});

export const logLevelAwsIoTOperationsApiSchema: EnumSchema<LogLevelAwsIoTOperationsApi> =
  s.enumOf<LogLevelAwsIoTOperationsApi>(LogLevelAwsIoTOperationsApi);
