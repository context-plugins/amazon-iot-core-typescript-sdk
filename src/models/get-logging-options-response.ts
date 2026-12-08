import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  logLevelAwsIoTLoggingOptionsApiSchema,
  type LogLevelAwsIoTLoggingOptionsApi,
} from "./log-level-aws-io-tlogging-options-api.js";

export type GetLoggingOptionsResponse = {
  /** The ARN of the IAM role that grants access. */
  roleArn?: string;
  /** The logging level. */
  logLevel?: LogLevelAwsIoTLoggingOptionsApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getLoggingOptionsResponseSchema: Schema<GetLoggingOptionsResponse> =
  s.object<GetLoggingOptionsResponse>(
    {
      roleArn: s.optional(s.string()),
      logLevel: s.optional(s.lazy(() => logLevelAwsIoTLoggingOptionsApiSchema)),
    },
    { additionalProperties: s.json() },
  );
