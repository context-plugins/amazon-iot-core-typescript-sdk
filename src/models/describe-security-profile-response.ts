import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { alertTargetSchema, type AlertTarget } from "./alert-target.js";
import { behaviorSchema, type Behavior } from "./behavior.js";
import { metricToRetainSchema, type MetricToRetain } from "./metric-to-retain.js";
import { metricsExportConfigSchema, type MetricsExportConfig } from "./metrics-export-config.js";

export type DescribeSecurityProfileResponse = {
  /** The name of the security profile. */
  securityProfileName?: string;
  /** The ARN of the security profile. */
  securityProfileArn?: string;
  /**
   * A description of the security profile (associated with the security profile when it was created
   * or updated).
   */
  securityProfileDescription?: string;
  /** Specifies the behaviors that, when violated by a device (thing), cause an alert. */
  behaviors?: Behavior[];
  /** Where the alerts are sent. (Alerts are always sent to the console.) */
  alertTargets?: Record<string, AlertTarget>;
  /**
   * Please use DescribeSecurityProfileResponse$additionalMetricsToRetainV2 instead. A list of
   * metrics whose data is retained (stored). By default, data is retained for any metric used in
   * the profile's behaviors, but it is also retained for any metric specified here.
   */
  additionalMetricsToRetain?: string[];
  /**
   * A list of metrics whose data is retained (stored). By default, data is retained for any metric
   * used in the profile's behaviors, but it is also retained for any metric specified here.
   */
  additionalMetricsToRetainV2?: MetricToRetain[];
  /**
   * The version of the security profile. A new version is generated whenever the security profile
   * is updated.
   */
  version?: number;
  /** The time the security profile was created. */
  creationDate?: Date;
  /** The time the security profile was last modified. */
  lastModifiedDate?: Date;
  metricsExportConfig?: MetricsExportConfig;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeSecurityProfileResponseSchema: Schema<DescribeSecurityProfileResponse> =
  s.object<DescribeSecurityProfileResponse>(
    {
      securityProfileName: s.optional(s.string()),
      securityProfileArn: s.optional(s.string()),
      securityProfileDescription: s.optional(s.string()),
      behaviors: s.optional(s.array(s.lazy(() => behaviorSchema))),
      alertTargets: s.optional(
        s.record(
          s.string(),
          s.lazy(() => alertTargetSchema),
        ),
      ),
      additionalMetricsToRetain: s.optional(s.array(s.string())),
      additionalMetricsToRetainV2: s.optional(s.array(s.lazy(() => metricToRetainSchema))),
      version: s.optional(s.int()),
      creationDate: s.optional(s.dateTime()),
      lastModifiedDate: s.optional(s.dateTime()),
      metricsExportConfig: s.optional(s.lazy(() => metricsExportConfigSchema)),
    },
    { additionalProperties: s.json() },
  );
