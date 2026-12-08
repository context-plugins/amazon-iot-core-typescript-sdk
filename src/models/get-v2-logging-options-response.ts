import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  defaultLogLevelAwsIoTOperationsApiSchema,
  type DefaultLogLevelAwsIoTOperationsApi,
} from "./default-log-level-aws-io-toperations-api.js";
import { logEventConfigurationSchema, type LogEventConfiguration } from "./log-event-configuration.js";

export type GetV2LoggingOptionsResponse = {
  /** The IAM role ARN IoT uses to write to your CloudWatch logs. */
  roleArn?: string;
  /** The default log level. */
  defaultLogLevel?: DefaultLogLevelAwsIoTOperationsApi;
  /** Disables all logs. */
  disableAllLogs?: boolean;
  /** The list of event configurations that override account-level logging. */
  eventConfigurations?: LogEventConfiguration[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getV2LoggingOptionsResponseSchema: Schema<GetV2LoggingOptionsResponse> =
  s.object<GetV2LoggingOptionsResponse>(
    {
      roleArn: s.optional(s.string()),
      defaultLogLevel: s.optional(s.lazy(() => defaultLogLevelAwsIoTOperationsApiSchema)),
      disableAllLogs: s.optional(s.boolean()),
      eventConfigurations: s.optional(s.array(s.lazy(() => logEventConfigurationSchema))),
    },
    { additionalProperties: s.json() },
  );
