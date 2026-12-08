import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Specifies the type of information to be logged. */
export const LogLevelEnum = {
  Debug: "DEBUG",
  Info: "INFO",
  Error: "ERROR",
  Warn: "WARN",
  Disabled: "DISABLED",
} as const;
export type LogLevelEnum = (typeof LogLevelEnum)[keyof typeof LogLevelEnum] | (string & {});

export const logLevelEnumSchema: EnumSchema<LogLevelEnum> = s.enumOf<LogLevelEnum>(LogLevelEnum);
