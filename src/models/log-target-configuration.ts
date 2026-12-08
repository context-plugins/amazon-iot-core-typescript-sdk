import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  logLevelLogTargetConfigurationSchema,
  type LogLevelLogTargetConfiguration,
} from "./log-level-log-target-configuration.js";
import { logTargetSchema, type LogTarget } from "./log-target.js";

export type LogTargetConfiguration = {
  logTarget?: LogTarget;
  /** The logging level. */
  logLevel?: LogLevelLogTargetConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const logTargetConfigurationSchema: Schema<LogTargetConfiguration> = s.object<LogTargetConfiguration>(
  {
    logTarget: s.optional(s.lazy(() => logTargetSchema)),
    logLevel: s.optional(s.lazy(() => logLevelLogTargetConfigurationSchema)),
  },
  { additionalProperties: s.json() },
);
