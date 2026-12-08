import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { failureTypeSchema, type FailureType } from "./failure-type.js";

export type AwsJobAbortCriteria = {
  /** The type of job execution failures that can initiate a job abort. */
  failureType: FailureType;
  /** The type of job action to take to initiate the job abort. @default "CANCEL" */
  action?: "CANCEL";
  /**
   * The minimum percentage of job execution failures that must occur to initiate the job abort.
   * Amazon Web Services IoT Core supports up to two digits after the decimal (for example, 10.9 and
   * 10.99, but not 10.999).
   */
  thresholdPercentage: number;
  /**
   * The minimum number of things which must receive job execution notifications before the job can
   * be aborted.
   */
  minNumberOfExecutedThings: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const awsJobAbortCriteriaSchema: Schema<AwsJobAbortCriteria> = s.object<AwsJobAbortCriteria>(
  {
    failureType: failureTypeSchema,
    action: s.defaulted(s.literal("CANCEL"), "CANCEL"),
    thresholdPercentage: s.float64(),
    minNumberOfExecutedThings: s.int(),
  },
  { additionalProperties: s.json() },
);
