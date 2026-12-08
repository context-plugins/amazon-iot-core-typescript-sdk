import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { abortConfigSchema, type AbortConfig } from "./abort-config.js";
import {
  jobExecutionsRetryConfigSchema,
  type JobExecutionsRetryConfig,
} from "./job-executions-retry-config.js";
import {
  jobExecutionsRolloutConfigSchema,
  type JobExecutionsRolloutConfig,
} from "./job-executions-rollout-config.js";
import { presignedUrlConfigSchema, type PresignedUrlConfig } from "./presigned-url-config.js";
import { timeoutConfigSchema, type TimeoutConfig } from "./timeout-config.js";

export type JobsRequestUpdateJob = {
  /** A short text description of the job. */
  description?: string;
  presignedUrlConfig?: PresignedUrlConfig;
  jobExecutionsRolloutConfig?: JobExecutionsRolloutConfig;
  abortConfig?: AbortConfig;
  timeoutConfig?: TimeoutConfig;
  jobExecutionsRetryConfig?: JobExecutionsRetryConfig;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const jobsRequestUpdateJobSchema: Schema<JobsRequestUpdateJob> = s.object<JobsRequestUpdateJob>(
  {
    description: s.optional(s.string()),
    presignedUrlConfig: s.optional(s.lazy(() => presignedUrlConfigSchema)),
    jobExecutionsRolloutConfig: s.optional(s.lazy(() => jobExecutionsRolloutConfigSchema)),
    abortConfig: s.optional(s.lazy(() => abortConfigSchema)),
    timeoutConfig: s.optional(s.lazy(() => timeoutConfigSchema)),
    jobExecutionsRetryConfig: s.optional(s.lazy(() => jobExecutionsRetryConfigSchema)),
  },
  { additionalProperties: s.json() },
);
