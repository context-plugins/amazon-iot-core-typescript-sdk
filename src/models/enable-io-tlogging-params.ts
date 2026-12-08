import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { logLevelEnumSchema, type LogLevelEnum } from "./log-level-enum.js";

export type EnableIoTLoggingParams = {
  /** The Amazon Resource Name (ARN) of the IAM role used for logging. */
  roleArnForLogging: string;
  /** Specifies the type of information to be logged. */
  logLevel: LogLevelEnum;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const enableIoTLoggingParamsSchema: Schema<EnableIoTLoggingParams> = s.object<EnableIoTLoggingParams>(
  {
    roleArnForLogging: s.string(),
    logLevel: logLevelEnumSchema,
  },
  { additionalProperties: s.json() },
);
