import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The log level. */
export const LogLevelV2LoggingLevelRequest = {
  Debug: "DEBUG",
  Info: "INFO",
  Error: "ERROR",
  Warn: "WARN",
  Disabled: "DISABLED",
} as const;
export type LogLevelV2LoggingLevelRequest =
  | (typeof LogLevelV2LoggingLevelRequest)[keyof typeof LogLevelV2LoggingLevelRequest]
  | (string & {});

export const logLevelV2LoggingLevelRequestSchema: EnumSchema<LogLevelV2LoggingLevelRequest> =
  s.enumOf<LogLevelV2LoggingLevelRequest>(LogLevelV2LoggingLevelRequest);
