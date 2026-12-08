import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RateIncreaseCriteria = {
  /**
   * The threshold for number of notified things that will initiate the increase in rate of rollout.
   */
  numberOfNotifiedThings?: number;
  /**
   * The threshold for number of succeeded things that will initiate the increase in rate of
   * rollout.
   */
  numberOfSucceededThings?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const rateIncreaseCriteriaSchema: Schema<RateIncreaseCriteria> = s.object<RateIncreaseCriteria>(
  {
    numberOfNotifiedThings: s.optional(s.int()),
    numberOfSucceededThings: s.optional(s.int()),
  },
  { additionalProperties: s.json() },
);
