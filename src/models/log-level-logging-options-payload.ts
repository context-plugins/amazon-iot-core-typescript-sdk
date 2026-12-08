import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The log level. */
export const LogLevelLoggingOptionsPayload = {
  Debug: "DEBUG",
  Info: "INFO",
  Error: "ERROR",
  Warn: "WARN",
  Disabled: "DISABLED",
} as const;
export type LogLevelLoggingOptionsPayload =
  | (typeof LogLevelLoggingOptionsPayload)[keyof typeof LogLevelLoggingOptionsPayload]
  | (string & {});

export const logLevelLoggingOptionsPayloadSchema: EnumSchema<LogLevelLoggingOptionsPayload> =
  s.enumOf<LogLevelLoggingOptionsPayload>(LogLevelLoggingOptionsPayload);
