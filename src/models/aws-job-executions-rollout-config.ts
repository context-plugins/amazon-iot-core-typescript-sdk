import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  awsJobExponentialRolloutRateSchema,
  type AwsJobExponentialRolloutRate,
} from "./aws-job-exponential-rollout-rate.js";

export type AwsJobExecutionsRolloutConfig = {
  /** The maximum number of OTA update job executions started per minute. */
  maximumPerMinute?: number;
  exponentialRate?: AwsJobExponentialRolloutRate;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const awsJobExecutionsRolloutConfigSchema: Schema<AwsJobExecutionsRolloutConfig> =
  s.object<AwsJobExecutionsRolloutConfig>(
    {
      maximumPerMinute: s.optional(s.int()),
      exponentialRate: s.optional(s.lazy(() => awsJobExponentialRolloutRateSchema)),
    },
    { additionalProperties: s.json() },
  );
