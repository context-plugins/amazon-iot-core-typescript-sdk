import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  awsJobRateIncreaseCriteriaSchema,
  type AwsJobRateIncreaseCriteria,
} from "./aws-job-rate-increase-criteria.js";

export type AwsJobExponentialRolloutRate = {
  /**
   * The minimum number of things that will be notified of a pending job, per minute, at the start
   * of the job rollout. This is the initial rate of the rollout.
   */
  baseRatePerMinute: number;
  /**
   * The rate of increase for a job rollout. The number of things notified is multiplied by this
   * factor.
   */
  incrementFactor: number;
  rateIncreaseCriteria: AwsJobRateIncreaseCriteria;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const awsJobExponentialRolloutRateSchema: Schema<AwsJobExponentialRolloutRate> =
  s.object<AwsJobExponentialRolloutRate>(
    {
      baseRatePerMinute: s.int(),
      incrementFactor: s.float64(),
      rateIncreaseCriteria: awsJobRateIncreaseCriteriaSchema,
    },
    { additionalProperties: s.json() },
  );
