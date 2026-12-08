import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { alertTargetSchema, type AlertTarget } from "./alert-target.js";
import { behaviorSchema, type Behavior } from "./behavior.js";
import { metricToRetainSchema, type MetricToRetain } from "./metric-to-retain.js";
import { metricsExportConfigSchema, type MetricsExportConfig } from "./metrics-export-config.js";

export type SecurityProfilesRequestUpdateSecurityProfile = {
  /** A description of the security profile. */
  securityProfileDescription?: string;
  /** Specifies the behaviors that, when violated by a device (thing), cause an alert. */
  behaviors?: Behavior[];
  /** Where the alerts are sent. (Alerts are always sent to the console.) */
  alertTargets?: Record<string, AlertTarget>;
  /**
   * Please use UpdateSecurityProfileRequest$additionalMetricsToRetainV2 instead. A list of metrics
   * whose data is retained (stored). By default, data is retained for any metric used in the
   * profile's behaviors, but it is also retained for any metric specified here. Can be used with
   * custom metrics; cannot be used with dimensions.
   */
  additionalMetricsToRetain?: string[];
  /**
   * A list of metrics whose data is retained (stored). By default, data is retained for any metric
   * used in the profile's behaviors, but it is also retained for any metric specified here. Can be
   * used with custom metrics; cannot be used with dimensions.
   */
  additionalMetricsToRetainV2?: MetricToRetain[];
  /**
   * If true, delete all behaviors defined for this security profile. If any behaviors are defined
   * in the current invocation, an exception occurs.
   */
  deleteBehaviors?: boolean;
  /**
   * If true, delete all alertTargets defined for this security profile. If any alertTargets are
   * defined in the current invocation, an exception occurs.
   */
  deleteAlertTargets?: boolean;
  /**
   * If true, delete all additionalMetricsToRetain defined for this security profile. If any
   * additionalMetricsToRetain are defined in the current invocation, an exception occurs.
   */
  deleteAdditionalMetricsToRetain?: boolean;
  metricsExportConfig?: MetricsExportConfig;
  /** Set the value as true to delete metrics export related configurations. */
  deleteMetricsExportConfig?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const securityProfilesRequestUpdateSecurityProfileSchema: Schema<SecurityProfilesRequestUpdateSecurityProfile> =
  s.object<SecurityProfilesRequestUpdateSecurityProfile>(
    {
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
      deleteBehaviors: s.optional(s.boolean()),
      deleteAlertTargets: s.optional(s.boolean()),
      deleteAdditionalMetricsToRetain: s.optional(s.boolean()),
      metricsExportConfig: s.optional(s.lazy(() => metricsExportConfigSchema)),
      deleteMetricsExportConfig: s.optional(s.boolean()),
    },
    { additionalProperties: s.json() },
  );
