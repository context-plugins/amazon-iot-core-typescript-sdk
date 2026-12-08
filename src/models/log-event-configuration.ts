import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  logLevelAwsIoTOperationsApiSchema,
  type LogLevelAwsIoTOperationsApi,
} from "./log-level-aws-io-toperations-api.js";

export type LogEventConfiguration = {
  /** The type of event to log. These include event types like Connect, Publish, and Disconnect. */
  eventType: string;
  /**
   * The logging level for the specified event type. Determines the verbosity of log messages
   * generated for this event type.
   */
  logLevel?: LogLevelAwsIoTOperationsApi;
  /**
   * CloudWatch Log Group for event-based logging. Specifies where log events should be sent. The
   * log destination for event-based logging overrides default Log Group for the specified event
   * type and applies to all resources associated with that event.
   */
  logDestination?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const logEventConfigurationSchema: Schema<LogEventConfiguration> = s.object<LogEventConfiguration>(
  {
    eventType: s.string(),
    logLevel: s.optional(s.lazy(() => logLevelAwsIoTOperationsApiSchema)),
    logDestination: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
