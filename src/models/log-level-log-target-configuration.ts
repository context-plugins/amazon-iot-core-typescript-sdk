import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The logging level. */
export const LogLevelLogTargetConfiguration = {
  Debug: "DEBUG",
  Info: "INFO",
  Error: "ERROR",
  Warn: "WARN",
  Disabled: "DISABLED",
} as const;
export type LogLevelLogTargetConfiguration =
  | (typeof LogLevelLogTargetConfiguration)[keyof typeof LogLevelLogTargetConfiguration]
  | (string & {});

export const logLevelLogTargetConfigurationSchema: EnumSchema<LogLevelLogTargetConfiguration> =
  s.enumOf<LogLevelLogTargetConfiguration>(LogLevelLogTargetConfiguration);
