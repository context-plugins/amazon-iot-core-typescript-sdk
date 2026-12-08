import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { alertTargetSchema, type AlertTarget } from "./alert-target.js";
import { behaviorSchema, type Behavior } from "./behavior.js";
import { metricToRetainSchema, type MetricToRetain } from "./metric-to-retain.js";
import { metricsExportConfigSchema, type MetricsExportConfig } from "./metrics-export-config.js";

export type UpdateSecurityProfileResponse = {
  /** The name of the security profile that was updated. */
  securityProfileName?: string;
  /** The ARN of the security profile that was updated. */
  securityProfileArn?: string;
  /** The description of the security profile. */
  securityProfileDescription?: string;
  /** Specifies the behaviors that, when violated by a device (thing), cause an alert. */
  behaviors?: Behavior[];
  /** Where the alerts are sent. (Alerts are always sent to the console.) */
  alertTargets?: Record<string, AlertTarget>;
  /**
   * Please use UpdateSecurityProfileResponse$additionalMetricsToRetainV2 instead. A list of metrics
   * whose data is retained (stored). By default, data is retained for any metric used in the
   * security profile's behaviors, but it is also retained for any metric specified here.
   */
  additionalMetricsToRetain?: string[];
  /**
   * A list of metrics whose data is retained (stored). By default, data is retained for any metric
   * used in the profile's behaviors, but it is also retained for any metric specified here. Can be
   * used with custom metrics; cannot be used with dimensions.
   */
  additionalMetricsToRetainV2?: MetricToRetain[];
  /** The updated version of the security profile. */
  version?: number;
  /** The time the security profile was created. */
  creationDate?: Date;
  /** The time the security profile was last modified. */
  lastModifiedDate?: Date;
  metricsExportConfig?: MetricsExportConfig;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateSecurityProfileResponseSchema: Schema<UpdateSecurityProfileResponse> =
  s.object<UpdateSecurityProfileResponse>(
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
