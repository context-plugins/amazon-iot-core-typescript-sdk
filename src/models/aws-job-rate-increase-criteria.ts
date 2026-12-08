import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AwsJobRateIncreaseCriteria = {
  /**
   * When this number of things have been notified, it will initiate an increase in the rollout
   * rate.
   */
  numberOfNotifiedThings?: number;
  /**
   * When this number of things have succeeded in their job execution, it will initiate an increase
   * in the rollout rate.
   */
  numberOfSucceededThings?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const awsJobRateIncreaseCriteriaSchema: Schema<AwsJobRateIncreaseCriteria> =
  s.object<AwsJobRateIncreaseCriteria>(
    {
      numberOfNotifiedThings: s.optional(s.int()),
      numberOfSucceededThings: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
