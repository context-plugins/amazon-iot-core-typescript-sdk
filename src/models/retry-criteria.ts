import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  failureTypeRetryCriteriaSchema,
  type FailureTypeRetryCriteria,
} from "./failure-type-retry-criteria.js";

export type RetryCriteria = {
  /** The type of job execution failures that can initiate a job retry. */
  failureType: FailureTypeRetryCriteria;
  /** The number of retries allowed for a failure type for the job. */
  numberOfRetries: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const retryCriteriaSchema: Schema<RetryCriteria> = s.object<RetryCriteria>(
  {
    failureType: failureTypeRetryCriteriaSchema,
    numberOfRetries: s.int(),
  },
  { additionalProperties: s.json() },
);
