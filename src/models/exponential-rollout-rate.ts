import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { rateIncreaseCriteriaSchema, type RateIncreaseCriteria } from "./rate-increase-criteria.js";

export type ExponentialRolloutRate = {
  /**
   * The minimum number of things that will be notified of a pending job, per minute at the start of
   * job rollout. This parameter allows you to define the initial rate of rollout.
   */
  baseRatePerMinute: number;
  /**
   * The exponential factor to increase the rate of rollout for a job. Amazon Web Services IoT Core
   * supports up to one digit after the decimal (for example, 1.5, but not 1.55).
   */
  incrementFactor: number;
  rateIncreaseCriteria: RateIncreaseCriteria;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const exponentialRolloutRateSchema: Schema<ExponentialRolloutRate> = s.object<ExponentialRolloutRate>(
  {
    baseRatePerMinute: s.int(),
    incrementFactor: s.float64(),
    rateIncreaseCriteria: rateIncreaseCriteriaSchema,
  },
  { additionalProperties: s.json() },
);
