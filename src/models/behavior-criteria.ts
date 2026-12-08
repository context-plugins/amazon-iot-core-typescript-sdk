import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { comparisonOperatorSchema, type ComparisonOperator } from "./comparison-operator.js";
import {
  machineLearningDetectionConfigSchema,
  type MachineLearningDetectionConfig,
} from "./machine-learning-detection-config.js";
import { metricValueSchema, type MetricValue } from "./metric-value.js";
import { statisticalThresholdSchema, type StatisticalThreshold } from "./statistical-threshold.js";

export type BehaviorCriteria = {
  /**
   * The operator that relates the thing measured (metric) to the criteria (containing a value or
   * statisticalThreshold). Valid operators include: string-list: in-set and not-in-set number-list:
   * in-set and not-in-set ip-address-list: in-cidr-set and not-in-cidr-set number: less-than,
   * less-than-equals, greater-than, and greater-than-equals
   */
  comparisonOperator?: ComparisonOperator;
  value?: MetricValue;
  /**
   * Use this to specify the time duration over which the behavior is evaluated, for those criteria
   * that have a time dimension (for example, NUM_MESSAGES_SENT). For a statisticalThreshhold metric
   * comparison, measurements from all devices are accumulated over this time duration before being
   * used to calculate percentiles, and later, measurements from an individual device are also
   * accumulated over this time duration before being given a percentile rank. Cannot be used with
   * list-based metric datatypes.
   */
  durationSeconds?: number;
  /**
   * If a device is in violation of the behavior for the specified number of consecutive datapoints,
   * an alarm occurs. If not specified, the default is 1.
   */
  consecutiveDatapointsToAlarm?: number;
  /**
   * If an alarm has occurred and the offending device is no longer in violation of the behavior for
   * the specified number of consecutive datapoints, the alarm is cleared. If not specified, the
   * default is 1.
   */
  consecutiveDatapointsToClear?: number;
  statisticalThreshold?: StatisticalThreshold;
  mlDetectionConfig?: MachineLearningDetectionConfig;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const behaviorCriteriaSchema: Schema<BehaviorCriteria> = s.object<BehaviorCriteria>(
  {
    comparisonOperator: s.optional(s.lazy(() => comparisonOperatorSchema)),
    value: s.optional(s.lazy(() => metricValueSchema)),
    durationSeconds: s.optional(s.int()),
    consecutiveDatapointsToAlarm: s.optional(s.int()),
    consecutiveDatapointsToClear: s.optional(s.int()),
    statisticalThreshold: s.optional(s.lazy(() => statisticalThresholdSchema)),
    mlDetectionConfig: s.optional(s.lazy(() => machineLearningDetectionConfigSchema)),
  },
  { additionalProperties: s.json() },
);
