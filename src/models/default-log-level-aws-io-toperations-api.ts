import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The default log level. */
export const DefaultLogLevelAwsIoTOperationsApi = {
  Debug: "DEBUG",
  Info: "INFO",
  Error: "ERROR",
  Warn: "WARN",
  Disabled: "DISABLED",
} as const;
export type DefaultLogLevelAwsIoTOperationsApi =
  | (typeof DefaultLogLevelAwsIoTOperationsApi)[keyof typeof DefaultLogLevelAwsIoTOperationsApi]
  | (string & {});

export const defaultLogLevelAwsIoTOperationsApiSchema: EnumSchema<DefaultLogLevelAwsIoTOperationsApi> =
  s.enumOf<DefaultLogLevelAwsIoTOperationsApi>(DefaultLogLevelAwsIoTOperationsApi);
