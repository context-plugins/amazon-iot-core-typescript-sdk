import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  logLevelAwsIoTLogLevelsApiSchema,
  type LogLevelAwsIoTLogLevelsApi,
} from "./log-level-aws-io-tlog-levels-api.js";

export type FuotaTaskEventLogOption = {
  /** @default "Fuota" */
  event?: "Fuota";
  logLevel: LogLevelAwsIoTLogLevelsApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const fuotaTaskEventLogOptionSchema: Schema<FuotaTaskEventLogOption> =
  s.object<FuotaTaskEventLogOption>(
    {
      event: s.defaulted(s.literal("Fuota"), "Fuota"),
      logLevel: logLevelAwsIoTLogLevelsApiSchema,
      _keysMap: {
        event: "Event",
        logLevel: "LogLevel",
      },
    },
    { additionalProperties: s.json() },
  );
