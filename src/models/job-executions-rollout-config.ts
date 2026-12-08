import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { exponentialRolloutRateSchema, type ExponentialRolloutRate } from "./exponential-rollout-rate.js";

export type JobExecutionsRolloutConfig = {
  /**
   * The maximum number of things that will be notified of a pending job, per minute. This parameter
   * allows you to create a staged rollout.
   */
  maximumPerMinute?: number;
  exponentialRate?: ExponentialRolloutRate;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const jobExecutionsRolloutConfigSchema: Schema<JobExecutionsRolloutConfig> =
  s.object<JobExecutionsRolloutConfig>(
    {
      maximumPerMinute: s.optional(s.int()),
      exponentialRate: s.optional(s.lazy(() => exponentialRolloutRateSchema)),
    },
    { additionalProperties: s.json() },
  );
