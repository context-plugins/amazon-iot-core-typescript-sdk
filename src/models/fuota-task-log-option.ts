import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  fuotaTaskEventLogOptionSchema,
  type FuotaTaskEventLogOption,
} from "./fuota-task-event-log-option.js";
import {
  logLevelAwsIoTLogLevelsApiSchema,
  type LogLevelAwsIoTLogLevelsApi,
} from "./log-level-aws-io-tlog-levels-api.js";

export type FuotaTaskLogOption = {
  /** The FUOTA task type. @default "LoRaWAN" */
  type?: "LoRaWAN";
  logLevel: LogLevelAwsIoTLogLevelsApi;
  events?: FuotaTaskEventLogOption[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const fuotaTaskLogOptionSchema: Schema<FuotaTaskLogOption> = s.object<FuotaTaskLogOption>(
  {
    type: s.defaulted(s.literal("LoRaWAN"), "LoRaWAN"),
    logLevel: logLevelAwsIoTLogLevelsApiSchema,
    events: s.optional(s.array(s.lazy(() => fuotaTaskEventLogOptionSchema))),
    _keysMap: {
      type: "Type",
      logLevel: "LogLevel",
      events: "Events",
    },
  },
  { additionalProperties: s.json() },
);
