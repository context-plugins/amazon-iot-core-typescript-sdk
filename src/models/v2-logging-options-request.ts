import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  defaultLogLevelV2LoggingOptionsRequestSchema,
  type DefaultLogLevelV2LoggingOptionsRequest,
} from "./default-log-level-v2-logging-options-request.js";
import { logEventConfigurationSchema, type LogEventConfiguration } from "./log-event-configuration.js";

export type V2LoggingOptionsRequest = {
  /** The ARN of the role that allows IoT to write to Cloudwatch logs. */
  roleArn?: string;
  /** The default logging level. */
  defaultLogLevel?: DefaultLogLevelV2LoggingOptionsRequest;
  /** If true all logs are disabled. The default is false. */
  disableAllLogs?: boolean;
  /** The list of event configurations that override account-level logging. */
  eventConfigurations?: LogEventConfiguration[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const v2LoggingOptionsRequestSchema: Schema<V2LoggingOptionsRequest> =
  s.object<V2LoggingOptionsRequest>(
    {
      roleArn: s.optional(s.string()),
      defaultLogLevel: s.optional(s.lazy(() => defaultLogLevelV2LoggingOptionsRequestSchema)),
      disableAllLogs: s.optional(s.boolean()),
      eventConfigurations: s.optional(s.array(s.lazy(() => logEventConfigurationSchema))),
    },
    { additionalProperties: s.json() },
  );
