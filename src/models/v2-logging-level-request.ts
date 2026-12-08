import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  logLevelV2LoggingLevelRequestSchema,
  type LogLevelV2LoggingLevelRequest,
} from "./log-level-v2-logging-level-request.js";
import { logTargetSchema, type LogTarget } from "./log-target.js";

export type V2LoggingLevelRequest = {
  logTarget: LogTarget;
  /** The log level. */
  logLevel: LogLevelV2LoggingLevelRequest;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const v2LoggingLevelRequestSchema: Schema<V2LoggingLevelRequest> = s.object<V2LoggingLevelRequest>(
  {
    logTarget: logTargetSchema,
    logLevel: logLevelV2LoggingLevelRequestSchema,
  },
  { additionalProperties: s.json() },
);
