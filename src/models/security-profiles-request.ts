import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { alertTargetSchema, type AlertTarget } from "./alert-target.js";
import { behaviorSchema, type Behavior } from "./behavior.js";
import { metricToRetainSchema, type MetricToRetain } from "./metric-to-retain.js";
import { metricsExportConfigSchema, type MetricsExportConfig } from "./metrics-export-config.js";
import { tagSchema, type Tag } from "./tag.js";

export type SecurityProfilesRequest = {
  /** A description of the security profile. */
  securityProfileDescription?: string;
  /** Specifies the behaviors that, when violated by a device (thing), cause an alert. */
  behaviors?: Behavior[];
  /**
   * Specifies the destinations to which alerts are sent. (Alerts are always sent to the console.)
   * Alerts are generated when a device (thing) violates a behavior.
   */
  alertTargets?: Record<string, AlertTarget>;
  /**
   * Please use CreateSecurityProfileRequest$additionalMetricsToRetainV2 instead. A list of metrics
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
  /** Metadata that can be used to manage the security profile. */
  tags?: Tag[];
  metricsExportConfig?: MetricsExportConfig;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const securityProfilesRequestSchema: Schema<SecurityProfilesRequest> =
  s.object<SecurityProfilesRequest>(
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
      tags: s.optional(s.array(s.lazy(() => tagSchema))),
      metricsExportConfig: s.optional(s.lazy(() => metricsExportConfigSchema)),
    },
    { additionalProperties: s.json() },
  );
