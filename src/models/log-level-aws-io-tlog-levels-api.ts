import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const LogLevelAwsIoTLogLevelsApi = {
  Info: "INFO",
  Error: "ERROR",
  Disabled: "DISABLED",
} as const;
export type LogLevelAwsIoTLogLevelsApi =
  | (typeof LogLevelAwsIoTLogLevelsApi)[keyof typeof LogLevelAwsIoTLogLevelsApi]
  | (string & {});

export const logLevelAwsIoTLogLevelsApiSchema: EnumSchema<LogLevelAwsIoTLogLevelsApi> =
  s.enumOf<LogLevelAwsIoTLogLevelsApi>(LogLevelAwsIoTLogLevelsApi);
